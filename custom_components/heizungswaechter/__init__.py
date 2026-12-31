"""HeizungsWächter – Gas/Öl/Fossil Heizung Monitor für Home Assistant."""
from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.config_validation import config_entry_only_config_schema
from homeassistant.helpers.typing import ConfigType

from .const import (
    CONF_FUEL_TYPE,
    CONF_TEMPERATURE_SENSOR,
    DEFAULT_FUEL_TYPE,
    DOMAIN,
    FUEL_DEVICE_CLASS,
    PLATFORMS,
    VERSION,
)
from .coordinator import HeizungsWaechterCoordinator

_LOGGER = logging.getLogger(__name__)

CARD_FILENAME = "heizungswaechter-card.js"
CARD_URL = f"/heizungswaechter/{CARD_FILENAME}"

CONFIG_SCHEMA = config_entry_only_config_schema(DOMAIN)


async def _async_register_card(hass: HomeAssistant) -> None:
    """Lovelace-Card (React/Vite-Build) einmalig bereitstellen und laden."""
    if hass.data.get(f"{DOMAIN}_card_registered"):
        return
    card_file = Path(__file__).parent / "www" / CARD_FILENAME
    if not card_file.is_file():
        _LOGGER.warning("Card-Datei %s nicht gefunden – Frontend-Card deaktiviert", card_file)
        return
    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_URL, str(card_file), cache_headers=True)]
    )
    add_extra_js_url(hass, f"{CARD_URL}?v={VERSION}")
    hass.data[f"{DOMAIN}_card_registered"] = True
    _LOGGER.debug("HeizungsWächter-Card unter %s registriert", CARD_URL)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Integration einmalig einrichten (Card-Ressource registrieren)."""
    hass.data.setdefault(DOMAIN, {})
    await _async_register_card(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up HeizungsWächter from a config entry."""
    hass.data.setdefault(DOMAIN, {})

    # Fallback, falls async_setup nicht gelaufen ist (z. B. Reload).
    await _async_register_card(hass)

    coordinator = HeizungsWaechterCoordinator(hass, entry)
    await coordinator.async_setup()
    hass.data[DOMAIN][entry.entry_id] = coordinator

    # Bei Options-Änderungen den ganzen Entry neu laden: so werden auch
    # Einheit/Name/Device-Class der Verbrauchssensoren und das Device-Model
    # aktualisiert und die laufende Session bleibt über den Store erhalten.
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    _LOGGER.info("HeizungsWächter '%s' gestartet", entry.title)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        coordinator: HeizungsWaechterCoordinator | None = hass.data.get(
            DOMAIN, {}
        ).pop(entry.entry_id, None)
        if coordinator:
            await coordinator.async_teardown()
    return unload_ok


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Options geändert – Integration neu laden."""
    _async_reset_stale_volume_units(hass, entry)
    sensor = {**entry.data, **entry.options}.get(CONF_TEMPERATURE_SENSOR)
    if sensor:
        new_unique_id = f"{DOMAIN}_{sensor}"
        if entry.unique_id != new_unique_id:
            existing = hass.config_entries.async_entry_for_domain_unique_id(
                DOMAIN, new_unique_id
            )
            if existing is None or existing.entry_id == entry.entry_id:
                # Unique-ID folgt dem (änderbaren) Sensor, sonst blockiert die
                # alte Sensor-ID später eine neue Instanz mit diesem Sensor.
                hass.config_entries.async_update_entry(entry, unique_id=new_unique_id)
                # async_update_entry feuert den Listener erneut – dieser
                # Task übernimmt dann den eigentlichen Reload.
                return
    await hass.config_entries.async_reload(entry.entry_id)


def _async_reset_stale_volume_units(
    hass: HomeAssistant, entry: ConfigEntry
) -> None:
    """Nach einem Brennstoffwechsel alte Einheiten-Overrides entfernen.

    HA speichert Einheit/Device-Class eines Sensors in der Entity-Registry und
    würde nach Heizöl → Erdgas weiter in Litern rechnen (418 L statt 0,418 m³).
    """
    cfg = {**entry.data, **entry.options}
    fuel = str(cfg.get(CONF_FUEL_TYPE, DEFAULT_FUEL_TYPE))
    expected_class = FUEL_DEVICE_CLASS.get(fuel)
    registry = er.async_get(hass)
    for suffix in ("volumen_heute", "volumen_monat", "volumen_gesamt"):
        entity_id = registry.async_get_entity_id(
            "sensor", DOMAIN, f"{entry.entry_id}_{suffix}"
        )
        if not entity_id:
            continue
        reg_entry = registry.async_get(entity_id)
        if reg_entry is None or reg_entry.original_device_class == expected_class:
            continue
        registry.async_update_entity_options(entity_id, "sensor.private", None)
        registry.async_update_entity_options(entity_id, "sensor", None)
        registry.async_update_entity(entity_id, unit_of_measurement=None)
