"""Sensor-Plattform für HeizungsWächter – 18 Entitäten."""
from __future__ import annotations

from datetime import datetime
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorStateClass,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import UnitOfEnergy, UnitOfTime
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from .const import (
    CONF_BURNER_POWER_KW,
    CONF_EFFICIENCY,
    CONF_FUEL_PRICE_PER_KWH,
    CONF_FUEL_TYPE,
    CONF_TEMP_THRESHOLD,
    DEFAULT_FUEL_TYPE,
    DOMAIN,
    FUEL_TYPES,
    FUEL_UNIT,
    VERSION,
)
from .coordinator import HeizungsWaechterCoordinator


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: HeizungsWaechterCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            # Status & Temperatur
            StatusSensor(coordinator, entry),
            TemperaturSensor(coordinator, entry),
            # Laufzeit
            AktuelleLaufzeitSensor(coordinator, entry),
            LaufzeitHeuteSensor(coordinator, entry),
            LaufzeitMonatSensor(coordinator, entry),
            LaufzeitGesamtSensor(coordinator, entry),
            # Energie (kWh)
            KwhHeuteSensor(coordinator, entry),
            KwhMonatSensor(coordinator, entry),
            KwhGesamtSensor(coordinator, entry),
            # Kosten
            KostenHeuteSensor(coordinator, entry),
            KostenMonatSensor(coordinator, entry),
            KostenGesamtSensor(coordinator, entry),
            # Taktungen
            TaktungenHeuteSensor(coordinator, entry),
            TaktungenMonatSensor(coordinator, entry),
            TaktungenGesamtSensor(coordinator, entry),
            # Volumen / Masse (m³, L oder kg)
            VolumenHeuteSensor(coordinator, entry),
            VolumenMonatSensor(coordinator, entry),
            VolumenGesamtSensor(coordinator, entry),
        ]
    )


# ── Hilfsfunktionen ───────────────────────────────────────────────────────────

def _merged(entry: ConfigEntry) -> dict:
    return {**entry.data, **entry.options}


def _fuel(entry: ConfigEntry) -> str:
    return str(_merged(entry).get(CONF_FUEL_TYPE, DEFAULT_FUEL_TYPE))


def _device(entry: ConfigEntry) -> DeviceInfo:
    fuel = _fuel(entry)
    return DeviceInfo(
        identifiers={(DOMAIN, entry.entry_id)},
        name=entry.title,
        manufacturer="HeizungsWächter",
        model=FUEL_TYPES.get(fuel, "Fossil"),
        sw_version=VERSION,
    )


def _period_start(month: bool = False) -> datetime:
    now = dt_util.now()
    if month:
        return now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    return now.replace(hour=0, minute=0, second=0, microsecond=0)


# ── Basis-Klasse ──────────────────────────────────────────────────────────────

class _Base(SensorEntity):
    _attr_should_poll = False
    _attr_has_entity_name = True

    def __init__(
        self,
        coordinator: HeizungsWaechterCoordinator,
        entry: ConfigEntry,
        suffix: str,
    ) -> None:
        self._c = coordinator
        self._entry = entry
        self._attr_unique_id = f"{entry.entry_id}_{suffix}"
        self._attr_translation_key = suffix
        self._attr_device_info = _device(entry)

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(
            self.hass.bus.async_listen(
                f"{DOMAIN}_updated_{self._entry.entry_id}",
                self._on_update,
            )
        )

    @callback
    def _on_update(self, _event) -> None:
        self.async_write_ha_state()


# ── Status ────────────────────────────────────────────────────────────────────

class StatusSensor(_Base):
    _attr_icon = "mdi:fire"
    _attr_device_class = SensorDeviceClass.ENUM

    def __init__(self, c, e):
        super().__init__(c, e, "status")
        self._attr_options = ["AN", "AUS"]

    @property
    def available(self) -> bool:
        return self._c.source_available

    @property
    def native_value(self) -> str:
        return "AN" if self._c.burner_on else "AUS"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        cfg = _merged(self._entry)
        fuel = str(cfg.get(CONF_FUEL_TYPE, DEFAULT_FUEL_TYPE))
        return {
            "schwellwert_c": cfg.get(CONF_TEMP_THRESHOLD),
            "brennerleistung_kw": cfg.get(CONF_BURNER_POWER_KW),
            "brennstoff": FUEL_TYPES.get(fuel, ""),
            "brennstoff_einheit": FUEL_UNIT.get(fuel, ""),
            "wirkungsgrad": cfg.get(CONF_EFFICIENCY),
            "preis_pro_kwh": cfg.get(CONF_FUEL_PRICE_PER_KWH),
        }


class TemperaturSensor(_Base):
    _attr_device_class = SensorDeviceClass.TEMPERATURE
    _attr_native_unit_of_measurement = "°C"
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_icon = "mdi:thermometer-high"

    def __init__(self, c, e):
        super().__init__(c, e, "temperatur")

    @property
    def available(self) -> bool:
        return self._c.source_available

    @property
    def native_value(self) -> float | None:
        value = self._c.read_sensor_temp()
        return round(value, 1) if value is not None else None


# ── Laufzeit ──────────────────────────────────────────────────────────────────

class AktuelleLaufzeitSensor(_Base):
    _attr_native_unit_of_measurement = UnitOfTime.MINUTES
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_icon = "mdi:timer-play"

    def __init__(self, c, e):
        super().__init__(c, e, "laufzeit_aktuell")

    @property
    def native_value(self) -> float:
        return round(self._c.current_session_s / 60, 1)


class LaufzeitHeuteSensor(_Base):
    _attr_native_unit_of_measurement = UnitOfTime.MINUTES
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:timer-outline"

    def __init__(self, c, e):
        super().__init__(c, e, "laufzeit_heute")

    @property
    def native_value(self) -> float:
        return round(self._c.runtime_today_s / 60, 1)


class LaufzeitMonatSensor(_Base):
    _attr_native_unit_of_measurement = UnitOfTime.HOURS
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:timer-outline"

    def __init__(self, c, e):
        super().__init__(c, e, "laufzeit_monat")

    @property
    def native_value(self) -> float:
        return round(self._c.runtime_month_s / 3600, 2)


class LaufzeitGesamtSensor(_Base):
    _attr_native_unit_of_measurement = UnitOfTime.HOURS
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:timer-sand"

    def __init__(self, c, e):
        super().__init__(c, e, "laufzeit_gesamt")

    @property
    def native_value(self) -> float:
        return round(self._c.runtime_total_s / 3600, 2)


# ── Energie (kWh) ─────────────────────────────────────────────────────────────

class KwhHeuteSensor(_Base):
    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:lightning-bolt"

    def __init__(self, c, e):
        super().__init__(c, e, "kwh_heute")

    @property
    def native_value(self) -> float:
        return round(self._c.kwh_today, 3)


class KwhMonatSensor(_Base):
    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:lightning-bolt"

    def __init__(self, c, e):
        super().__init__(c, e, "kwh_monat")

    @property
    def native_value(self) -> float:
        return round(self._c.kwh_month, 2)


class KwhGesamtSensor(_Base):
    _attr_device_class = SensorDeviceClass.ENERGY
    _attr_native_unit_of_measurement = UnitOfEnergy.KILO_WATT_HOUR
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:lightning-bolt"

    def __init__(self, c, e):
        super().__init__(c, e, "kwh_gesamt")

    @property
    def native_value(self) -> float:
        return round(self._c.kwh_total, 2)


# ── Kosten ────────────────────────────────────────────────────────────────────
# MONETARY erlaubt nur state_class TOTAL (nicht TOTAL_INCREASING); für die
# Tages-/Monatssensoren liefert last_reset den Periodenbeginn.

class KostenHeuteSensor(_Base):
    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_native_unit_of_measurement = "EUR"
    _attr_state_class = SensorStateClass.TOTAL
    _attr_icon = "mdi:currency-eur"

    def __init__(self, c, e):
        super().__init__(c, e, "kosten_heute")

    @property
    def native_value(self) -> float:
        return round(self._c.cost_today, 4)

    @property
    def last_reset(self) -> datetime | None:
        return _period_start()


class KostenMonatSensor(_Base):
    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_native_unit_of_measurement = "EUR"
    _attr_state_class = SensorStateClass.TOTAL
    _attr_icon = "mdi:currency-eur"

    def __init__(self, c, e):
        super().__init__(c, e, "kosten_monat")

    @property
    def native_value(self) -> float:
        return round(self._c.cost_month, 2)

    @property
    def last_reset(self) -> datetime | None:
        return _period_start(month=True)


class KostenGesamtSensor(_Base):
    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_native_unit_of_measurement = "EUR"
    _attr_state_class = SensorStateClass.TOTAL
    _attr_icon = "mdi:currency-eur"

    def __init__(self, c, e):
        super().__init__(c, e, "kosten_gesamt")

    @property
    def native_value(self) -> float:
        return round(self._c.cost_total, 2)


# ── Taktungen ─────────────────────────────────────────────────────────────────

class TaktungenHeuteSensor(_Base):
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:counter"

    def __init__(self, c, e):
        super().__init__(c, e, "taktungen_heute")

    @property
    def native_value(self) -> int:
        return self._c.cycles_today


class TaktungenMonatSensor(_Base):
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:counter"

    def __init__(self, c, e):
        super().__init__(c, e, "taktungen_monat")

    @property
    def native_value(self) -> int:
        return self._c.cycles_month


class TaktungenGesamtSensor(_Base):
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_icon = "mdi:counter"

    def __init__(self, c, e):
        super().__init__(c, e, "taktungen_gesamt")

    @property
    def native_value(self) -> int:
        return self._c.cycles_total


# ── Volumen / Masse ───────────────────────────────────────────────────────────

_FUEL_DEVICE_CLASS = {
    "heizoel": SensorDeviceClass.VOLUME,
    "erdgas": SensorDeviceClass.GAS,
    "fluessiggas": SensorDeviceClass.WEIGHT,
    "pellets": SensorDeviceClass.WEIGHT,
}

_FUEL_ICON = {
    "heizoel": "mdi:barrel",
    "erdgas": "mdi:meter-gas",
    "fluessiggas": "mdi:propane-tank",
    "pellets": "mdi:sack",
}


class _VolumeBase(_Base):
    _attr_state_class = SensorStateClass.TOTAL_INCREASING

    def __init__(self, c, e, suffix: str):
        super().__init__(c, e, suffix)
        fuel = _fuel(e)
        self._attr_native_unit_of_measurement = FUEL_UNIT.get(fuel, "L")
        self._attr_device_class = _FUEL_DEVICE_CLASS.get(fuel)
        self._attr_icon = _FUEL_ICON.get(fuel, "mdi:gauge")


class VolumenHeuteSensor(_VolumeBase):
    def __init__(self, c, e):
        super().__init__(c, e, "volumen_heute")

    @property
    def native_value(self) -> float:
        return round(self._c.volume_today, 3)


class VolumenMonatSensor(_VolumeBase):
    def __init__(self, c, e):
        super().__init__(c, e, "volumen_monat")

    @property
    def native_value(self) -> float:
        return round(self._c.volume_month, 3)


class VolumenGesamtSensor(_VolumeBase):
    def __init__(self, c, e):
        super().__init__(c, e, "volumen_gesamt")

    @property
    def native_value(self) -> float:
        return round(self._c.volume_total, 3)
