"""Coordinator für HeizungsWächter – verwaltet Brenner-Zustand und Statistiken."""
from __future__ import annotations

import logging
import math
from datetime import datetime, timedelta, timezone

from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import (
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    CONF_BURNER_POWER_KW,
    CONF_EFFICIENCY,
    CONF_FUEL_PRICE_PER_KWH,
    CONF_FUEL_TYPE,
    CONF_TEMP_THRESHOLD,
    CONF_TEMPERATURE_SENSOR,
    DEFAULT_BURNER_POWER,
    DEFAULT_EFFICIENCY,
    DEFAULT_FUEL_PRICE,
    DEFAULT_FUEL_TYPE,
    DEFAULT_TEMP_THRESHOLD,
    DOMAIN,
    FUEL_CALORIFIC,
    STORAGE_KEY,
    STORAGE_VERSION,
)

_LOGGER = logging.getLogger(__name__)

# Debounced Persistenz (Sekunden) – Store schreibt beim HA-Shutdown sofort.
SAVE_DELAY = 60.0
UPDATE_INTERVAL = timedelta(minutes=1)

# Nach einem Neustart wird eine laufende Session nur fortgesetzt, wenn der
# letzte Snapshot nicht älter als diese Zeitspanne ist – sonst ist unklar,
# ob der Brenner in der Zwischenzeit getaktet hat.
MAX_SESSION_RESUME_GAP = timedelta(hours=2)

_OFFLINE_STATES = ("unknown", "unavailable")


def _as_float(value: object, default: float = 0.0) -> float:
    try:
        result = float(value)  # type: ignore[arg-type]
    except (TypeError, ValueError):
        return default
    return result if math.isfinite(result) else default


def _as_int(value: object, default: int = 0) -> int:
    try:
        return int(value)  # type: ignore[arg-type]
    except (TypeError, ValueError):
        return default


def _parse_dt(value: object) -> datetime | None:
    """Parse einen ISO-Zeitstempel aus dem Store als aware UTC-Datetime."""
    if not isinstance(value, str) or not value:
        return None
    try:
        parsed = datetime.fromisoformat(value)
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


class HeizungsWaechterCoordinator:
    """Verwaltet den Brennerzustand und alle akkumulierten Statistiken."""

    def __init__(self, hass: HomeAssistant, entry) -> None:
        self.hass = hass
        self.entry = entry
        self._store = Store(hass, STORAGE_VERSION, f"{STORAGE_KEY}_{entry.entry_id}")
        self._cfg: dict = {}

        # Brenner-Zustand
        self.burner_on: bool = False
        self._burner_start: datetime | None = None
        # Bis zu diesem Zeitpunkt (UTC) ist die laufende Session bereits
        # in die Zähler eingeflossen. Trennt Session-Anzeige von der
        # Abrechnung über Tages-/Monatsgrenzen.
        self._accounted_until: datetime | None = None
        self.current_session_s: float = 0.0

        # Tageszähler
        self.runtime_today_s: float = 0.0
        self.kwh_today: float = 0.0
        self.cost_today: float = 0.0
        self.volume_today: float = 0.0
        self.cycles_today: int = 0

        # Monatszähler
        self.runtime_month_s: float = 0.0
        self.kwh_month: float = 0.0
        self.cost_month: float = 0.0
        self.volume_month: float = 0.0
        self.cycles_month: int = 0

        # Gesamtzähler
        self.runtime_total_s: float = 0.0
        self.kwh_total: float = 0.0
        self.cost_total: float = 0.0
        self.volume_total: float = 0.0
        self.cycles_total: int = 0

        # Rollover-Tracking
        self._last_date: str = ""
        self._last_month: str = ""

        # Sensor-Ausfall: verhindert, dass Offline-Zeiten als Laufzeit zählen
        self._sensor_was_offline: bool = False
        self._offline_was_on: bool = False
        # Nur eine aktiv überwachte Session darf beim Rollover geteilt werden
        self._session_live: bool = False

        # Beim Laden wiederhergestellte Session-Metadaten
        self._restored_start: datetime | None = None
        self._restored_accounted: datetime | None = None
        self._restored_saved_at: datetime | None = None

        self._dirty = False
        self._unsub_sensor = None
        self._unsub_interval = None

    # ── Konfiguration ──────────────────────────────────────────────────────── #

    def reload_config(self) -> None:
        self._cfg = {**self.entry.data, **self.entry.options}

    @property
    def _threshold(self) -> float:
        return float(
            self._cfg.get(CONF_TEMP_THRESHOLD, DEFAULT_TEMP_THRESHOLD)
        )

    @property
    def _power_kw(self) -> float:
        return float(self._cfg.get(CONF_BURNER_POWER_KW, DEFAULT_BURNER_POWER))

    @property
    def _price(self) -> float:
        return float(self._cfg.get(CONF_FUEL_PRICE_PER_KWH, DEFAULT_FUEL_PRICE))

    @property
    def _efficiency(self) -> float:
        return float(self._cfg.get(CONF_EFFICIENCY, DEFAULT_EFFICIENCY)) / 100.0

    @property
    def _fuel_type(self) -> str:
        return str(self._cfg.get(CONF_FUEL_TYPE, DEFAULT_FUEL_TYPE))

    @property
    def sensor_entity_id(self) -> str:
        return str(self._cfg.get(CONF_TEMPERATURE_SENSOR, ""))

    @property
    def source_available(self) -> bool:
        """True, solange der konfigurierte Temperatursensor einen Wert liefert."""
        state = self.hass.states.get(self.sensor_entity_id)
        return state is not None and state.state not in _OFFLINE_STATES

    # ── Setup / Teardown ───────────────────────────────────────────────────── #

    async def async_setup(self) -> None:
        self.reload_config()
        await self._load()
        self._restore_open_session()
        self._check_rollover()
        if self._dirty:
            # Wiederhergestellte Session/Rollover sofort persistieren, damit
            # auch ein baldiges Herunterfahren nichts verliert.
            self._schedule_save()

        self._unsub_sensor = async_track_state_change_event(
            self.hass,
            [self.sensor_entity_id],
            self._on_sensor_change,
        )
        # Minütlicher Takt: Rollover, Live-Session und Persistenz,
        # auch wenn der Zigbee-Sensor lange nichts meldet.
        self._unsub_interval = async_track_time_interval(
            self.hass, self._on_interval, UPDATE_INTERVAL
        )

        # Aktuellen Zustand übernehmen (auch nach HA-Neustart, ohne
        # eine Phantom-Taktung zu zählen)
        temp = self.read_sensor_temp()
        if temp is not None:
            self._sync_burner_state(temp)
        else:
            self._sensor_was_offline = True
            self._offline_was_on = self.burner_on
            self._session_live = False
            self._burner_start = None
            self._accounted_until = None
            self.current_session_s = 0.0

    async def async_teardown(self) -> None:
        if self._unsub_sensor:
            self._unsub_sensor()
            self._unsub_sensor = None
        if self._unsub_interval:
            self._unsub_interval()
            self._unsub_interval = None
        await self._save()

    # ── Sensor-Änderung / Takt ─────────────────────────────────────────────── #

    @callback
    def _on_sensor_change(self, event) -> None:
        new = event.data.get("new_state")
        temp = None
        if new is not None and new.state not in _OFFLINE_STATES:
            temp = self._state_to_celsius(new)

        if temp is None:
            self._handle_sensor_offline(event)
            return

        self._check_rollover()
        if self._sensor_was_offline:
            self._handle_sensor_recovery(temp)
        else:
            self._update_burner(temp)
        self._fire_update()

    @callback
    def _on_interval(self, _now) -> None:
        self._check_rollover()
        if self.burner_on and self._burner_start:
            self.current_session_s = (
                dt_util.utcnow() - self._burner_start
            ).total_seconds()
        # Nur schreiben, wenn sich seit dem letzten Write etwas geändert hat.
        # Während einer laufenden Session reicht der Snapshot beim Schalten
        # bzw. der Final-Write beim Herunterfahren (Session-Start wird
        # mitgespeichert und beim nächsten Start nachgerechnet).
        if self._dirty:
            self._schedule_save()
        self._fire_update()

    def read_sensor_temp(self) -> float | None:
        """Temperatur des Quellsensors in °C (None wenn nicht verfügbar)."""
        state = self.hass.states.get(self.sensor_entity_id)
        if state is None or state.state in _OFFLINE_STATES:
            return None
        return self._state_to_celsius(state)

    @staticmethod
    def _state_to_celsius(state) -> float | None:
        """Liest einen Sensorzustand und rechnet ihn nach °C um."""
        try:
            value = float(state.state)
        except (TypeError, ValueError):
            return None
        if not math.isfinite(value):
            return None
        unit = (getattr(state, "attributes", None) or {}).get(
            ATTR_UNIT_OF_MEASUREMENT
        )
        if unit in ("°F", "F"):
            value = (value - 32.0) * 5.0 / 9.0
        elif unit == "K":
            value = value - 273.15
        return value

    def _sync_burner_state(self, temp: float) -> None:
        """Brennerzustand ohne Zählung setzen (Setup / Neustart).

        Eine aus dem Store wiederhergestellte laufende Session wird nur
        fortgesetzt, wenn der letzte Snapshot frisch genug ist. Die
        Downtime wird dabei nicht als Laufzeit gezählt.
        """
        now = dt_util.utcnow()
        is_on = temp >= self._threshold

        if is_on and self.burner_on and self._burner_start:
            resume_from = self._accounted_until
            if (
                resume_from is not None
                and now - resume_from <= MAX_SESSION_RESUME_GAP
            ):
                # Session fortsetzen – Lücke seit dem letzten Snapshot
                # (HA-Neustart/Reload) nicht mitzählen.
                self._accounted_until = now
                self._session_live = True
                self.current_session_s = (now - self._burner_start).total_seconds()
                return
            # Zu lange her: neue Session, aber keinen Phantom-Start zählen.
            self.burner_on = True
            self._burner_start = now
            self._accounted_until = now
            self._session_live = True
            self.current_session_s = 0.0
            return

        self.burner_on = is_on
        if is_on:
            self._burner_start = now
            self._accounted_until = now
            self._session_live = True
            self.current_session_s = 0.0
        else:
            self._burner_start = None
            self._accounted_until = None
            self._session_live = False
            self.current_session_s = 0.0

    def _update_burner(self, temp: float) -> None:
        now = dt_util.utcnow()
        was_on = self.burner_on
        is_on = temp >= self._threshold

        if is_on and not was_on:
            # Brenner springt AN
            self.burner_on = True
            self._burner_start = now
            self._accounted_until = now
            self._session_live = True
            self.current_session_s = 0.0
            self.cycles_today += 1
            self.cycles_month += 1
            self.cycles_total += 1
            self._dirty = True
            self._schedule_save()

        elif not is_on and was_on:
            # Brenner geht AUS
            self._accrue(now)
            self.burner_on = False
            self._burner_start = None
            self._accounted_until = None
            self._session_live = False
            self.current_session_s = 0.0
            self._dirty = True
            self._schedule_save()

        elif is_on and was_on and self._burner_start:
            # Noch am laufen – live Session-Zeit aktualisieren
            self.current_session_s = (now - self._burner_start).total_seconds()

    def _handle_sensor_offline(self, event=None) -> None:
        """Quellsensor meldet nichts mehr – laufende Session einsammeln."""
        if self._sensor_was_offline:
            return

        self._sensor_was_offline = True
        was_on = self.burner_on
        self._offline_was_on = was_on

        if was_on and self._burner_start and self._accounted_until:
            now = dt_util.utcnow()
            event_time = getattr(event, "time_fired", None)
            until = now
            if isinstance(event_time, datetime) and event_time.tzinfo is not None:
                until = min(now, event_time.astimezone(timezone.utc))
            if until > self._accounted_until:
                self._accrue(until)

        self._session_live = False
        self._burner_start = None
        self._accounted_until = None
        self.current_session_s = 0.0

        if was_on:
            self._dirty = True
            self._schedule_save()
        self._fire_update()

    def _handle_sensor_recovery(self, temp: float) -> None:
        """Erste gültige Temperatur nach einem Sensor-Ausfall verarbeiten."""
        self._sensor_was_offline = False
        was_on = self._offline_was_on
        self._offline_was_on = False
        now = dt_util.utcnow()
        is_on = temp >= self._threshold

        if was_on:
            # Brenner lief vor dem Ausfall weiter – keinen Phantom-Start zählen
            self.burner_on = is_on
            if is_on:
                self._burner_start = now
                self._accounted_until = now
                self._session_live = True
            else:
                self._burner_start = None
                self._accounted_until = None
                self._session_live = False
            self.current_session_s = 0.0
            self._dirty = True
            self._schedule_save()
            return

        # Brenner war aus: normale Zustands-Erkennung
        self.burner_on = False
        self._update_burner(temp)

    def _accrue(self, until: datetime) -> None:
        """Akkumuliert die laufende Session bis zu einem Zeitpunkt."""
        if self._accounted_until is None:
            self._accounted_until = until
            return
        if until <= self._accounted_until:
            return
        elapsed = (until - self._accounted_until).total_seconds()
        self._accounted_until = until
        self._accumulate(elapsed)

    def _accumulate(self, seconds: float) -> None:
        """Laufzeit, Brennstoff-Energie, Kosten und Volumen addieren.

        Die Brennerleistung vom Typenschild ist die Nennwärmeleistung
        (Abgabe). Der verbrauchte Brennstoff ergibt sich daraus über den
        Wirkungsgrad:  kWh = P × h / η
        """
        if seconds <= 0:
            return
        hours = seconds / 3600.0
        effective = max(self._efficiency, 0.1)  # Schutz vor Division durch 0
        kwh = self._power_kw * hours / effective
        cost = kwh * self._price
        calorific = FUEL_CALORIFIC.get(self._fuel_type, 10.0)
        volume = kwh / calorific

        self.runtime_today_s += seconds
        self.runtime_month_s += seconds
        self.runtime_total_s += seconds
        self.kwh_today += kwh
        self.kwh_month += kwh
        self.kwh_total += kwh
        self.cost_today += cost
        self.cost_month += cost
        self.cost_total += cost
        self.volume_today += volume
        self.volume_month += volume
        self.volume_total += volume
        self._dirty = True

    # ── Rollover ───────────────────────────────────────────────────────────── #

    def _check_rollover(self) -> None:
        now_local = dt_util.now()
        today = now_local.strftime("%Y-%m-%d")
        month = now_local.strftime("%Y-%m")

        day_changed = bool(self._last_date and self._last_date != today)
        month_changed = bool(self._last_month and self._last_month != month)

        if day_changed or month_changed:
            boundaries: list[datetime] = []
            if day_changed:
                boundaries.append(
                    now_local.replace(hour=0, minute=0, second=0, microsecond=0)
                )
            if month_changed:
                boundaries.append(
                    now_local.replace(
                        day=1, hour=0, minute=0, second=0, microsecond=0
                    )
                )

            # Laufende Session an der Periodengrenze trennen, damit die
            # Laufzeit vor Mitternacht nicht komplett dem neuen Tag zufällt.
            if (
                self._session_live
                and self.burner_on
                and self._burner_start
                and self._accounted_until
            ):
                boundary_utc = min(boundaries).astimezone(timezone.utc)
                now_utc = dt_util.utcnow()
                if self._accounted_until < boundary_utc <= now_utc:
                    self._accrue(boundary_utc)

            if day_changed:
                self.runtime_today_s = 0.0
                self.kwh_today = 0.0
                self.cost_today = 0.0
                self.volume_today = 0.0
                self.cycles_today = 0
            if month_changed:
                self.runtime_month_s = 0.0
                self.kwh_month = 0.0
                self.cost_month = 0.0
                self.volume_month = 0.0
                self.cycles_month = 0
            self._dirty = True

        self._last_date = today
        self._last_month = month

    # ── Persistenz ─────────────────────────────────────────────────────────── #

    def _schedule_save(self, delay: float = SAVE_DELAY) -> None:
        """Debounced Persistenz – Store schreibt spätestens beim HA-Shutdown."""
        self._dirty = False
        # Hinweis: Store.async_delay_save ist synchron (kein await/Task nötig).
        self._store.async_delay_save(self._snapshot, delay)

    def _snapshot(self) -> dict:
        return {
            "runtime_today_s": self.runtime_today_s,
            "runtime_month_s": self.runtime_month_s,
            "runtime_total_s": self.runtime_total_s,
            "kwh_today": self.kwh_today,
            "kwh_month": self.kwh_month,
            "kwh_total": self.kwh_total,
            "cost_today": self.cost_today,
            "cost_month": self.cost_month,
            "cost_total": self.cost_total,
            "volume_today": self.volume_today,
            "volume_month": self.volume_month,
            "volume_total": self.volume_total,
            "cycles_today": self.cycles_today,
            "cycles_month": self.cycles_month,
            "cycles_total": self.cycles_total,
            "burner_on": self.burner_on,
            "burner_start": (
                self._burner_start.isoformat() if self._burner_start else None
            ),
            "accounted_until": (
                self._accounted_until.isoformat()
                if self._accounted_until
                else None
            ),
            "saved_at": dt_util.utcnow().isoformat(),
            "last_date": self._last_date,
            "last_month": self._last_month,
        }

    async def _load(self) -> None:
        data = await self._store.async_load()
        if not isinstance(data, dict):
            return
        self.runtime_today_s = _as_float(data.get("runtime_today_s"))
        self.runtime_month_s = _as_float(data.get("runtime_month_s"))
        self.runtime_total_s = _as_float(data.get("runtime_total_s"))
        self.kwh_today = _as_float(data.get("kwh_today"))
        self.kwh_month = _as_float(data.get("kwh_month"))
        self.kwh_total = _as_float(data.get("kwh_total"))
        self.cost_today = _as_float(data.get("cost_today"))
        self.cost_month = _as_float(data.get("cost_month"))
        self.cost_total = _as_float(data.get("cost_total"))
        self.volume_today = _as_float(data.get("volume_today"))
        self.volume_month = _as_float(data.get("volume_month"))
        self.volume_total = _as_float(data.get("volume_total"))
        self.cycles_today = _as_int(data.get("cycles_today"))
        self.cycles_month = _as_int(data.get("cycles_month"))
        self.cycles_total = _as_int(data.get("cycles_total"))
        self.burner_on = bool(data.get("burner_on", False))
        self._last_date = str(data.get("last_date") or "")
        self._last_month = str(data.get("last_month") or "")
        self._restored_start = _parse_dt(data.get("burner_start"))
        self._restored_accounted = _parse_dt(data.get("accounted_until"))
        self._restored_saved_at = _parse_dt(data.get("saved_at"))

    def _restore_open_session(self) -> None:
        """Persistierte laufende Session bis zum Speicherzeitpunkt abrechnen."""
        start = self._restored_start
        accounted = self._restored_accounted
        saved_at = self._restored_saved_at
        self._restored_start = None
        self._restored_accounted = None
        self._restored_saved_at = None

        if not (self.burner_on and start and accounted and saved_at):
            return

        accounted = max(accounted, start)
        saved_at = max(saved_at, accounted)
        if saved_at > accounted:
            self._accumulate((saved_at - accounted).total_seconds())
        self._burner_start = start
        self._accounted_until = saved_at
        self._session_live = False
        self.current_session_s = 0.0

    async def _save(self) -> None:
        self._dirty = False
        await self._store.async_save(self._snapshot())

    def _fire_update(self) -> None:
        self.hass.bus.async_fire(f"{DOMAIN}_updated_{self.entry.entry_id}")
