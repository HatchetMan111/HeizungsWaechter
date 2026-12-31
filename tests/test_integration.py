"""Leichte Regressionstests für den HeizungsWächter-Kern (ohne HA-Testharness).

Lädt die Integrationsmodule als Namespace-Paket, mockt Store, Zeit und
Event-Bus und prüft Zählung, Rollover, Offline-Sensor, Persistenz und
die HA-Verträglichkeit der Sensor-Metadaten.
"""
from __future__ import annotations

import asyncio
import importlib
import sys
import types
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
COMP = ROOT / "custom_components" / "heizungswaechter"

# Package-__init__ (Frontend/HTTP) umgehen – nur die reinen Module laden
if "custom_components" not in sys.modules:
    cc = types.ModuleType("custom_components")
    cc.__path__ = [str(ROOT / "custom_components")]
    sys.modules["custom_components"] = cc
_pkg = types.ModuleType("custom_components.heizungswaechter")
_pkg.__path__ = [str(COMP)]
sys.modules["custom_components.heizungswaechter"] = _pkg

coord_mod = importlib.import_module("custom_components.heizungswaechter.coordinator")
const_mod = importlib.import_module("custom_components.heizungswaechter.const")
sensor_mod = importlib.import_module("custom_components.heizungswaechter.sensor")
config_flow_mod = importlib.import_module(
    "custom_components.heizungswaechter.config_flow"
)

TZ = timezone(timedelta(hours=1))


class FakeState:
    def __init__(self, state, attributes=None):
        self.state = str(state)
        self.attributes = attributes or {}


class FakeStates:
    def __init__(self):
        self._states = {}

    def get(self, entity_id):
        return self._states.get(entity_id)

    def set(self, entity_id, state, attributes=None):
        self._states[entity_id] = FakeState(state, attributes)


class FakeBus:
    def __init__(self):
        self.events = []

    def async_fire(self, event_type, data=None):
        self.events.append(event_type)


class FakeHass:
    def __init__(self):
        self.states = FakeStates()
        self.bus = FakeBus()
        self.data = {}

    def async_create_task(self, *args, **kwargs):
        raise AssertionError(
            "async_create_task darf für Store.async_delay_save nicht genutzt werden"
        )


class FakeStore:
    def __init__(self, hass, version, key):
        self.hass = hass
        self.version = version
        self.key = key
        self.data = None
        self.delay_calls = []
        self.pending = None
        self.saved = []

    async def async_load(self):
        return self.data

    def async_delay_save(self, data_func, delay=0):
        # Genau wie in HA: synchron, Rückgabe None
        self.delay_calls.append(delay)
        self.pending = data_func

    async def async_save(self, data):
        self.saved.append(data)

    def flush(self):
        assert self.pending is not None
        data = self.pending()
        self.pending = None
        self.saved.append(data)
        return data


class FakeTime:
    def __init__(self, now: datetime):
        self._now = now

    def set(self, value: datetime):
        self._now = value

    def advance(self, **kwargs):
        self._now += timedelta(**kwargs)

    def utcnow(self) -> datetime:
        return self._now.astimezone(timezone.utc)

    def now(self) -> datetime:
        return self._now


class FakeEntry:
    def __init__(self, data=None, options=None, entry_id="entry1"):
        self.entry_id = entry_id
        self.domain = const_mod.DOMAIN
        self.title = "Heizung Keller"
        self.data = data or {
            const_mod.CONF_NAME: "Heizung Keller",
            const_mod.CONF_TEMPERATURE_SENSOR: "sensor.ofenrohr",
            const_mod.CONF_TEMP_THRESHOLD: 60.0,
            const_mod.CONF_BURNER_POWER_KW: 18.0,
            const_mod.CONF_FUEL_TYPE: "heizoel",
            const_mod.CONF_FUEL_PRICE_PER_KWH: 0.10,
            const_mod.CONF_EFFICIENCY: 85.0,
        }
        self.options = options or {}


class FakeEvent:
    def __init__(self, new_state, time_fired=None):
        self.data = {"new_state": new_state}
        self.time_fired = time_fired


class Env:
    def __init__(self, monkeypatch, start=None):
        self.time = FakeTime(start or datetime(2026, 1, 15, 12, 0, tzinfo=TZ))
        monkeypatch.setattr(coord_mod, "Store", FakeStore)
        monkeypatch.setattr(coord_mod, "dt_util", self.time)
        monkeypatch.setattr(
            coord_mod,
            "async_track_state_change_event",
            lambda hass, entities, callback: (lambda: None),
        )
        monkeypatch.setattr(
            coord_mod,
            "async_track_time_interval",
            lambda hass, callback, interval: (lambda: None),
        )
        self.hass = FakeHass()
        self.entry = FakeEntry()
        self.coord = coord_mod.HeizungsWaechterCoordinator(self.hass, self.entry)
        self.store = self.coord._store

    def set_sensor(self, state, unit="°C"):
        attrs = {} if unit is None else {"unit_of_measurement": unit}
        self.hass.states.set("sensor.ofenrohr", state, attrs)

    def change(self, state, unit="°C"):
        attrs = {} if unit is None else {"unit_of_measurement": unit}
        self.hass.states.set("sensor.ofenrohr", state, attrs)
        new = FakeState(state, attrs)
        self.coord._on_sensor_change(FakeEvent(new, self.time.utcnow()))

    def setup(self):
        asyncio.run(self.coord.async_setup())

    def interval(self):
        self.coord._on_interval(self.time.utcnow())


@pytest.fixture
def env(monkeypatch):
    return Env(monkeypatch)


KWH_30MIN = 18.0 * 0.5 / 0.85  # 10.588 kWh bei 85 % Wirkungsgrad


def test_setup_reads_sensor_without_phantom_cycle(env):
    env.set_sensor("70")
    env.setup()
    c = env.coord
    assert c.burner_on is True
    assert c.cycles_total == 0
    assert c.current_session_s == 0

    env.time.advance(minutes=10)
    env.interval()
    assert c.current_session_s == pytest.approx(600)
    # Während der laufenden Session wird nicht minütlich geschrieben
    assert env.store.delay_calls == []

    env.change("40")
    assert c.burner_on is False
    assert c.runtime_total_s == pytest.approx(600)
    assert c.cycles_total == 0


def test_transition_on_off_accumulates_and_saves(env):
    env.set_sensor("40")
    env.setup()
    env.change("70")
    assert env.coord.cycles_total == 1
    assert env.store.delay_calls  # synchroner Save eingeplant, kein Task-Fehler

    env.time.advance(minutes=30)
    env.change("40")
    c = env.coord
    assert c.runtime_total_s == pytest.approx(1800)
    assert c.kwh_total == pytest.approx(KWH_30MIN)
    assert c.cost_total == pytest.approx(KWH_30MIN * 0.10)
    assert c.volume_total == pytest.approx(KWH_30MIN / 10.0)
    assert c.current_session_s == 0
    assert c.cycles_total == 1

    snap = env.store.flush()
    assert snap["burner_on"] is False
    assert snap["runtime_total_s"] == pytest.approx(1800)
    assert "saved_at" in snap


def test_schedule_save_is_synchronous(env):
    env.set_sensor("40")
    env.setup()
    env.coord._schedule_save()
    assert env.store.delay_calls == [coord_mod.SAVE_DELAY]
    snap = env.store.flush()
    assert snap["last_date"] == "2026-01-15"


def test_rollover_splits_running_session_at_midnight(env):
    env.time.set(datetime(2026, 1, 15, 23, 30, tzinfo=TZ))
    env.set_sensor("40")
    env.setup()
    env.change("70")  # 23:30 AN

    env.time.set(datetime(2026, 1, 16, 0, 10, tzinfo=TZ))
    env.interval()  # Rollover um Mitternacht
    c = env.coord
    assert c.runtime_total_s == pytest.approx(1800)  # 23:30–24:00
    assert c.runtime_month_s == pytest.approx(1800)
    assert c.runtime_today_s == 0.0  # neuer Tag
    assert c.cycles_today == 0
    assert c.current_session_s == pytest.approx(2400)

    env.change("40")  # 00:10 AUS
    assert c.runtime_today_s == pytest.approx(600)  # 00:00–00:10
    assert c.runtime_month_s == pytest.approx(2400)
    assert c.runtime_total_s == pytest.approx(2400)


def test_month_rollover(env):
    env.time.set(datetime(2026, 1, 31, 23, 50, tzinfo=TZ))
    env.set_sensor("40")
    env.setup()
    env.change("70")
    env.time.set(datetime(2026, 2, 1, 0, 10, tzinfo=TZ))
    env.interval()
    c = env.coord
    assert c.runtime_total_s == pytest.approx(600)
    assert c.runtime_month_s == 0.0
    assert c.runtime_today_s == 0.0
    env.change("40")
    assert c.runtime_today_s == pytest.approx(600)
    assert c.runtime_month_s == pytest.approx(600)
    assert c.runtime_total_s == pytest.approx(1200)


def test_offline_sensor_does_not_count_gap(env):
    env.set_sensor("40")
    env.setup()
    env.change("70")  # 12:00 AN
    env.time.advance(minutes=10)
    env.change("unavailable")  # 12:10 Sensor weg
    c = env.coord
    assert c.runtime_total_s == pytest.approx(600)
    assert c.burner_on is True
    assert c._burner_start is None

    env.time.advance(minutes=50)
    env.interval()
    assert c.runtime_total_s == pytest.approx(600)  # Lücke zählt nicht

    env.change("70")  # 13:00 wieder da, weiter AN
    assert c.burner_on is True
    assert c.cycles_total == 1  # kein Phantom-Start
    env.time.advance(minutes=5)
    env.change("40")  # 13:05 AUS
    assert c.runtime_total_s == pytest.approx(900)
    assert c.cycles_total == 1


def test_offline_sensor_recovery_off_does_not_count_cycle(env):
    env.set_sensor("40")
    env.setup()
    env.change("70")
    env.time.advance(minutes=10)
    env.change("unavailable")
    env.time.advance(minutes=20)
    env.change("40")
    c = env.coord
    assert c.burner_on is False
    assert c.cycles_total == 1
    assert c.runtime_total_s == pytest.approx(600)


def test_fahrenheit_source_is_converted(env):
    env.set_sensor("158", unit="°F")  # 70 °C
    env.setup()
    assert env.coord.burner_on is True
    assert env.coord.read_sensor_temp() == pytest.approx(70.0)

    env.change("100", unit="°F")  # 37,8 °C
    assert env.coord.burner_on is False


def test_restore_open_session_until_saved_at_then_off(env):
    start = datetime(2026, 1, 15, 12, 0, tzinfo=TZ)
    env.time.set(start + timedelta(minutes=40))
    env.store.data = {
        "runtime_today_s": 0.0,
        "runtime_month_s": 0.0,
        "runtime_total_s": 0.0,
        "burner_on": True,
        "burner_start": start.isoformat(),
        "accounted_until": start.isoformat(),
        "saved_at": (start + timedelta(minutes=30)).isoformat(),
        "last_date": "2026-01-15",
        "last_month": "2026-01",
    }
    env.set_sensor("40")
    env.setup()
    c = env.coord
    assert c.runtime_total_s == pytest.approx(1800)  # nur bis saved_at
    assert c.burner_on is False
    assert c.cycles_total == 0
    # Wiederhergestellte Laufzeit wird sofort (debounced) gespeichert
    assert env.store.delay_calls


def test_restore_resumes_fresh_session_without_downtime_gap(env):
    start = datetime(2026, 1, 15, 12, 0, tzinfo=TZ)
    saved = start + timedelta(minutes=30)
    env.time.set(start + timedelta(minutes=32))
    env.store.data = {
        "runtime_total_s": 0.0,
        "burner_on": True,
        "burner_start": start.isoformat(),
        "accounted_until": start.isoformat(),
        "saved_at": saved.isoformat(),
        "last_date": "2026-01-15",
        "last_month": "2026-01",
    }
    env.set_sensor("70")
    env.setup()
    c = env.coord
    assert c.runtime_total_s == pytest.approx(1800)
    assert c.burner_on is True
    assert c.cycles_total == 0
    assert c.current_session_s == pytest.approx(1920)
    assert c._accounted_until == env.time.utcnow()

    env.time.advance(minutes=10)
    env.change("40")
    # 12:32–12:42 zählen, die 2-Minuten-Downtime nicht
    assert c.runtime_total_s == pytest.approx(1800 + 600)


def test_restore_stale_session_does_not_resume_gap(env):
    start = datetime(2026, 1, 15, 0, 0, tzinfo=TZ)
    saved = start + timedelta(minutes=30)
    env.time.set(start + timedelta(hours=10))
    env.store.data = {
        "runtime_total_s": 0.0,
        "burner_on": True,
        "burner_start": start.isoformat(),
        "accounted_until": start.isoformat(),
        "saved_at": saved.isoformat(),
        "last_date": "2026-01-15",
        "last_month": "2026-01",
    }
    env.set_sensor("70")
    env.setup()
    c = env.coord
    assert c.runtime_total_s == pytest.approx(1800)  # bis saved_at
    assert c.burner_on is True
    assert c._burner_start == env.time.utcnow()  # nicht 10 h alt
    assert c.current_session_s == 0


def test_sensor_metadata_follow_ha_rules(env):
    # MONETARY darf nur TOTAL, nicht TOTAL_INCREASING
    from homeassistant.components.sensor import SensorStateClass

    assert sensor_mod.KostenHeuteSensor._attr_state_class == SensorStateClass.TOTAL
    assert sensor_mod.KostenMonatSensor._attr_state_class == SensorStateClass.TOTAL
    assert sensor_mod.KostenGesamtSensor._attr_state_class == SensorStateClass.TOTAL
    # Taktungen ohne Pseudo-Einheit "Starts"
    assert not hasattr(
        sensor_mod.TaktungenHeuteSensor, "_attr_native_unit_of_measurement"
    )
    # Alle Sensoren nutzen Entity-Translations
    assert sensor_mod._Base._attr_has_entity_name is True
    assert sensor_mod._FUEL_DEVICE_CLASS["heizoel"].value == "volume"
    assert sensor_mod._FUEL_DEVICE_CLASS["erdgas"].value == "gas"
    assert sensor_mod._FUEL_DEVICE_CLASS["pellets"].value == "weight"
    # Status-Attribute snake_case
    env.set_sensor("70")
    env.setup()
    status = sensor_mod.StatusSensor(env.coord, env.entry)
    attrs = status.extra_state_attributes
    assert attrs["schwellwert_c"] == 60.0
    assert attrs["brennerleistung_kw"] == 18.0
    assert attrs["brennstoff_einheit"] == "L"
    assert "schwellwert_°C" not in attrs


def test_config_flow_duplicate_check_considers_options():
    class Entry:
        def __init__(self, entry_id, data, options=None):
            self.entry_id = entry_id
            self.data = data
            self.options = options or {}

    class ConfigEntries:
        def __init__(self, entries):
            self._entries = entries

        def async_entries(self, domain):
            assert domain == const_mod.DOMAIN
            return self._entries

    class Hass:
        def __init__(self, entries):
            self.config_entries = ConfigEntries(entries)

    entries = [
        Entry("a", {"temperature_sensor": "sensor.alt"}),
        Entry("b", {"temperature_sensor": "sensor.x"}, {"temperature_sensor": "sensor.neu"}),
    ]
    hass = Hass(entries)
    assert config_flow_mod._sensor_in_use(hass, "sensor.neu") is True
    assert config_flow_mod._sensor_in_use(hass, "sensor.neu", "b") is False
    assert config_flow_mod._sensor_in_use(hass, "sensor.alt") is True
    assert config_flow_mod._sensor_in_use(hass, "sensor.frei") is False
