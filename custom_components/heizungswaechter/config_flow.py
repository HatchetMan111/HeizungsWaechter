"""Config Flow für HeizungsWächter.

Registriert die Integration im HA UI unter
Einstellungen → Geräte & Dienste → + Integration hinzufügen.
"""
from __future__ import annotations

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.helpers import selector

from .const import (
    CONF_BURNER_POWER_KW,
    CONF_EFFICIENCY,
    CONF_FUEL_PRICE_PER_KWH,
    CONF_FUEL_TYPE,
    CONF_NAME,
    CONF_TEMP_THRESHOLD,
    CONF_TEMPERATURE_SENSOR,
    DEFAULT_BURNER_POWER,
    DEFAULT_EFFICIENCY,
    DEFAULT_FUEL_PRICE,
    DEFAULT_FUEL_TYPE,
    DEFAULT_NAME,
    DEFAULT_TEMP_THRESHOLD,
    DOMAIN,
    FUEL_TYPES,
)


def _merged(entry: config_entries.ConfigEntry) -> dict:
    return {**entry.data, **entry.options}


def _sensor_in_use(
    hass, sensor: str, ignore_entry_id: str | None = None
) -> bool:
    """True, wenn eine andere Instanz denselben Sensor überwacht."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.entry_id == ignore_entry_id:
            continue
        if _merged(entry).get(CONF_TEMPERATURE_SENSOR) == sensor:
            return True
    return False


def _common_fields(defaults: dict, *, sensor_default: bool) -> dict:
    """Gemeinsame Formularfelder für Einrichtung und Optionen."""
    temperature_sensor = (
        vol.Required(
            CONF_TEMPERATURE_SENSOR,
            default=defaults.get(CONF_TEMPERATURE_SENSOR),
        )
        if sensor_default
        else vol.Required(CONF_TEMPERATURE_SENSOR)
    )
    return {
        temperature_sensor: selector.EntitySelector(
            selector.EntitySelectorConfig(
                domain="sensor",
                device_class="temperature",
            )
        ),
        vol.Required(
            CONF_TEMP_THRESHOLD,
            default=defaults.get(CONF_TEMP_THRESHOLD, DEFAULT_TEMP_THRESHOLD),
        ): selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=30,
                max=300,
                step=1,
                unit_of_measurement="°C",
                mode=selector.NumberSelectorMode.BOX,
            )
        ),
        vol.Required(
            CONF_BURNER_POWER_KW,
            default=defaults.get(CONF_BURNER_POWER_KW, DEFAULT_BURNER_POWER),
        ): selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=1,
                max=500,
                step=0.1,
                unit_of_measurement="kW",
                mode=selector.NumberSelectorMode.BOX,
            )
        ),
        vol.Required(
            CONF_FUEL_TYPE,
            default=defaults.get(CONF_FUEL_TYPE, DEFAULT_FUEL_TYPE),
        ): selector.SelectSelector(
            selector.SelectSelectorConfig(
                options=[
                    selector.SelectOptionDict(value=k, label=v)
                    for k, v in FUEL_TYPES.items()
                ],
                mode=selector.SelectSelectorMode.LIST,
            )
        ),
        vol.Required(
            CONF_FUEL_PRICE_PER_KWH,
            default=defaults.get(CONF_FUEL_PRICE_PER_KWH, DEFAULT_FUEL_PRICE),
        ): selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=0.001,
                max=10.0,
                step=0.001,
                unit_of_measurement="€/kWh",
                mode=selector.NumberSelectorMode.BOX,
            )
        ),
        vol.Required(
            CONF_EFFICIENCY,
            default=defaults.get(CONF_EFFICIENCY, DEFAULT_EFFICIENCY),
        ): selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=50,
                max=110,
                step=1,
                unit_of_measurement="%",
                mode=selector.NumberSelectorMode.BOX,
            )
        ),
    }


def _build_user_schema(defaults: dict) -> vol.Schema:
    """Formular für die Ersteinrichtung."""
    return vol.Schema(
        {
            # Name der Anlage
            vol.Required(
                CONF_NAME,
                default=defaults.get(CONF_NAME, DEFAULT_NAME),
            ): selector.TextSelector(
                selector.TextSelectorConfig(type=selector.TextSelectorType.TEXT)
            ),
            **_common_fields(defaults, sensor_default=False),
        }
    )


def _build_options_schema(defaults: dict) -> vol.Schema:
    """Formular für nachträgliche Änderungen (Optionen-Flow)."""
    return vol.Schema(_common_fields(defaults, sensor_default=True))


class HeizungsWaechterConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Vollständiger UI Config Flow für HeizungsWächter."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict | None = None
    ) -> config_entries.ConfigFlowResult:
        errors: dict[str, str] = {}

        if user_input is not None:
            sensor = user_input[CONF_TEMPERATURE_SENSOR]
            state = self.hass.states.get(sensor)
            if state is None:
                errors[CONF_TEMPERATURE_SENSOR] = "sensor_not_found"
            elif _sensor_in_use(self.hass, sensor):
                errors[CONF_TEMPERATURE_SENSOR] = "sensor_in_use"
            else:
                # Duplikat verhindern: gleicher Sensor darf nur einmal verwendet werden
                await self.async_set_unique_id(f"{DOMAIN}_{sensor}")
                self._abort_if_unique_id_configured()

                return self.async_create_entry(
                    title=user_input.get(CONF_NAME, DEFAULT_NAME),
                    data=user_input,
                )

        return self.async_show_form(
            step_id="user",
            data_schema=_build_user_schema(user_input or {}),
            errors=errors,
        )

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: config_entries.ConfigEntry,
    ) -> config_entries.OptionsFlow:
        # Ab HA 2024.12 stellt der OptionsFlow config_entry als
        # Property bereit – kein Konstruktor-Argument mehr.
        return HeizungsWaechterOptionsFlow()


class HeizungsWaechterOptionsFlow(config_entries.OptionsFlow):
    """Optionen-Flow: Einstellungen nachträglich im UI ändern."""

    async def async_step_init(
        self, user_input: dict | None = None
    ) -> config_entries.ConfigFlowResult:
        errors: dict[str, str] = {}

        if user_input is not None:
            sensor = user_input[CONF_TEMPERATURE_SENSOR]
            state = self.hass.states.get(sensor)
            if state is None:
                errors[CONF_TEMPERATURE_SENSOR] = "sensor_not_found"
            # Verhindern, dass zwei Instanzen denselben Sensor überwachen
            # (data + options berücksichtigen, da der Sensor änderbar ist)
            elif _sensor_in_use(
                self.hass, sensor, ignore_entry_id=self.config_entry.entry_id
            ):
                errors[CONF_TEMPERATURE_SENSOR] = "sensor_in_use"
            else:
                return self.async_create_entry(title="", data=user_input)

        # Aktuelle Werte (data + options zusammenführen) als Vorbelegung
        current = _merged(self.config_entry)
        return self.async_show_form(
            step_id="init",
            data_schema=_build_options_schema(current),
            errors=errors,
        )
