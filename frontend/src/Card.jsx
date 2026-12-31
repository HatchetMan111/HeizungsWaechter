import React, { useEffect, useMemo, useRef, useState } from "react";

const DOMAIN = "heizungswaechter";

// Alle unique_id-Suffixe der Integration (unique_id = "<entry_id>_<suffix>")
const SUFFIXES = [
  "status",
  "temperatur",
  "laufzeit_aktuell",
  "laufzeit_heute",
  "laufzeit_monat",
  "laufzeit_gesamt",
  "kwh_heute",
  "kwh_monat",
  "kwh_gesamt",
  "kosten_heute",
  "kosten_monat",
  "kosten_gesamt",
  "taktungen_heute",
  "taktungen_monat",
  "taktungen_gesamt",
  "volumen_heute",
  "volumen_monat",
  "volumen_gesamt",
];

const EMPTY_MAP = {};

const STRINGS = {
  de: {
    loading: "HeizungsWächter wird geladen…",
    noDevice: "Kein HeizungsWächter-Gerät gefunden.",
    noDeviceHint: "Integration unter Einstellungen → Geräte & Dienste einrichten.",
    loadError: "HeizungsWächter-Card konnte die Entities nicht laden.",
    loadErrorHint: "Alternativ Entities manuell setzen:",
    sensorOffline: "Sensor offline",
    burning: "Brennt",
    off: "Aus",
    noStatus: "Kein Status",
    flue: "Ofenrohr",
    threshold: "Schwelle",
    burnerPower: "Brennerleistung",
    burningFor: "Brennt seit",
    today: "Heute",
    month: "Monat",
    total: "Gesamt",
    runtime: "Laufzeit",
    energy: "Energie",
    cost: "Kosten",
    starts: "Starts",
    fuelToday: "Brennstoff heute",
    fuelMonth: "Brennstoff Monat",
    fuelTotal: "Brennstoff Gesamt",
    gaugeAria: "Ofenrohr-Temperatur im Verhältnis zum Schwellwert",
    devicePicker: "Heizungsanlage wählen",
  },
  en: {
    loading: "Loading HeizungsWächter…",
    noDevice: "No HeizungsWächter device found.",
    noDeviceHint: "Set up the integration under Settings → Devices & Services.",
    loadError: "HeizungsWächter card could not load its entities.",
    loadErrorHint: "Alternatively, configure entities manually:",
    sensorOffline: "Sensor offline",
    burning: "Burning",
    off: "Off",
    noStatus: "No status",
    flue: "Flue pipe",
    threshold: "Threshold",
    burnerPower: "Burner power",
    burningFor: "Burning for",
    today: "Today",
    month: "Month",
    total: "Total",
    runtime: "Runtime",
    energy: "Energy",
    cost: "Cost",
    starts: "Starts",
    fuelToday: "Fuel today",
    fuelMonth: "Fuel month",
    fuelTotal: "Fuel total",
    gaugeAria: "Flue pipe temperature relative to threshold",
    devicePicker: "Select heating system",
  },
};

function pickStrings(hass) {
  const lang = String((hass && hass.language) || "de").toLowerCase();
  return STRINGS[lang.startsWith("de") ? "de" : "en"];
}

// ── Auto-Erkennung über die HA-Registries ────────────────────────────────────

async function discoverDevices(hass) {
  const [entities, devices] = await Promise.all([
    hass.callWS({ type: "config/entity_registry/list" }),
    hass.callWS({ type: "config/device_registry/list" }),
  ]);

  const mine = (entities || []).filter(
    (e) => e && e.platform === DOMAIN && !e.disabled_by
  );
  const byDevice = new Map();
  for (const e of mine) {
    const key = e.device_id || "_";
    if (!byDevice.has(key)) byDevice.set(key, {});
    const map = byDevice.get(key);
    const uid = e.unique_id || "";
    const suffix = SUFFIXES.find((s) => uid === s || uid.endsWith(`_${s}`));
    if (suffix) map[suffix] = e.entity_id;
  }

  const deviceById = new Map((devices || []).map((d) => [d.id, d]));
  return Array.from(byDevice.entries())
    .filter(([, map]) => Object.keys(map).length > 0)
    .map(([id, map]) => {
      const dev = deviceById.get(id);
      return {
        id,
        map,
        name: dev?.name_by_user || dev?.name || "HeizungsWächter",
      };
    });
}

// ── Kleine Bausteine ─────────────────────────────────────────────────────────

function FlameIcon({ on }) {
  return (
    <svg
      className={`hw-flame${on ? " on" : ""}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
    </svg>
  );
}

function TileRow({ title, tiles }) {
  return (
    <div className="hw-section">
      <div className="hw-section-title">{title}</div>
      <div className="hw-grid">
        {tiles.map((t) => {
          const full = t.unit ? `${t.value} ${t.unit}` : t.value;
          return (
            <div className="hw-tile" key={t.label}>
              <div className="hw-tile-label">{t.label}</div>
              <div className="hw-tile-value" title={full} aria-label={full}>
                <span className="hw-tile-num" aria-hidden="true">
                  {t.value}
                </span>
                {t.unit && (
                  <span className="hw-tile-unit" aria-hidden="true">
                    {t.unit}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Haupt-Card ───────────────────────────────────────────────────────────────

// Intl-Formatter sind teuer – pro Sprache/Stellenzahl nur einmal erzeugen,
// da die Card im Sekundentakt neu rendert.
const FORMATTERS = new Map();
function numberFormatter(lang, digits) {
  const key = `${lang}|${digits}`;
  let f = FORMATTERS.get(key);
  if (!f) {
    f = new Intl.NumberFormat(lang, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    FORMATTERS.set(key, f);
  }
  return f;
}

function toNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : null;
}

function toCelsius(value, unit) {
  if (value == null) return null;
  const u = String(unit || "").toUpperCase();
  if (u.includes("F")) return ((value - 32) * 5) / 9;
  if (u === "K") return value - 273.15;
  return value;
}

function Card({ hass, config, onEntities }) {
  const [devices, setDevices] = useState(null);
  const [failed, setFailed] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [, forceTick] = useState(0);
  const devicesRef = useRef(null);

  // Manuell konfigurierte Entities überschreiben die Auto-Erkennung.
  // Leere/ungültige Konfiguration fällt auf Auto-Erkennung zurück.
  const manual = useMemo(() => {
    const raw = config && typeof config === "object" ? config.entities : null;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const cleaned = {};
    for (const [suffix, entityId] of Object.entries(raw)) {
      if (
        SUFFIXES.includes(suffix) &&
        typeof entityId === "string" &&
        entityId.trim()
      ) {
        cleaned[suffix] = entityId.trim();
      }
    }
    return Object.keys(cleaned).length > 0 ? cleaned : null;
  }, [config]);

  // Geräte-Erkennung: beim Mounten und erneut, wenn die WebSocket-Verbindung
  // (re)aufgebaut wird. Fehlgeschlagene Versuche werden wiederholt; erst nach
  // drei Fehlschlägen (ohne je geladene Daten) gibt es ein Fehlerbild.
  useEffect(() => {
    if (manual) return undefined;
    let alive = true;
    let timer;
    let attempt = 0;

    const load = () => {
      discoverDevices(hass)
        .then((found) => {
          if (!alive) return;
          devicesRef.current = found;
          setDevices(found);
          setFailed(false);
        })
        .catch(() => {
          if (!alive || devicesRef.current !== null) return;
          attempt += 1;
          if (attempt >= 3) {
            setFailed(true);
          } else {
            timer = setTimeout(load, 4000);
          }
        });
    };

    load();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hass.connected, manual]);

  const device = useMemo(() => {
    if (manual || !devices || devices.length === 0) return null;
    if (config.device) {
      const found = devices.find(
        (d) => d.id === config.device || d.name === config.device
      );
      if (found) return found;
    }
    if (selectedId) {
      const found = devices.find((d) => d.id === selectedId);
      if (found) return found;
    }
    return devices[0];
  }, [devices, config.device, selectedId, manual]);

  const entityMap = manual || (device && device.map) || EMPTY_MAP;

  // Relevante Entity-IDs an die Custom-Element-Hülle melden, damit sie nur
  // bei Änderungen an genau diesen Entities neu rendert.
  useEffect(() => {
    if (onEntities) onEntities(Object.values(entityMap));
  }, [entityMap, onEntities]);

  const get = (suffix) => {
    const entityId = entityMap[suffix];
    if (!entityId || !hass.states) return null;
    const s = hass.states[entityId];
    if (!s || s.state === "unknown" || s.state === "unavailable") return null;
    return s;
  };

  const num = (suffix) => {
    const s = get(suffix);
    return s ? toNumber(s.state) : null;
  };

  const unitOf = (suffix) => {
    const s = get(suffix);
    return (s && s.attributes && s.attributes.unit_of_measurement) || "";
  };

  const strings = pickStrings(hass);
  const lang = hass.language || "de";
  const nf = (value, digits) => numberFormatter(lang, digits).format(value);

  const fmtMinutes = (mins) => {
    if (mins == null) return "–";
    // Erst auf Minuten runden, dann teilen – sonst kann "1 h 60 min" entstehen.
    const total = Math.round(mins);
    if (total < 60) return `${nf(total, 0)} min`;
    const h = Math.floor(total / 60);
    const m = total % 60;
    return `${nf(h, 0)} h ${nf(m, 0)} min`;
  };

  const fmtHours = (hours) => {
    if (hours == null) return "–";
    if (hours < 10) return `${nf(hours, 1)} h`;
    return `${nf(hours, 0)} h`;
  };

  const fmtSession = (sec) => {
    const total = Math.max(0, Math.floor(sec));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    return `${m}:${String(s).padStart(2, "0")} min`;
  };

  const statusRaw = get("status");
  const hasStatusEntity = Boolean(entityMap.status);
  const burnerOn = Boolean(statusRaw && statusRaw.state === "AN");
  const sensorOffline = hasStatusEntity && !statusRaw;

  // Sekundentakt nur, solange der Brenner läuft
  useEffect(() => {
    if (!burnerOn) return undefined;
    const id = setInterval(() => forceTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [burnerOn]);

  const temp = num("temperatur");
  const tempUnit = unitOf("temperatur") || "°C";
  const attrs = (statusRaw && statusRaw.attributes) || {};
  const threshold = toNumber(attrs.schwellwert_c ?? attrs["schwellwert_°C"]);
  const powerKw = toNumber(
    attrs.brennerleistung_kw ?? attrs["brennerleistung_kW"]
  );
  const fuelUnitAttr = attrs.brennstoff_einheit || "";

  // Auslastung Richtung Schwellwert: Temperatur ggf. nach °C umrechnen
  const tempC = toCelsius(temp, tempUnit);
  const gaugePct =
    tempC != null && threshold != null && threshold > 0
      ? Math.min(100, Math.max(0, (tempC / threshold) * 100))
      : null;

  // Laufende Session: Basis aus dem Sensor, Sekunden lokal weiterlaufen lassen
  const sessionSensor = num("laufzeit_aktuell");
  const lastSessionVal = useRef(null);
  const [sessionBase, setSessionBase] = useState({ base: 0, at: Date.now() });

  useEffect(() => {
    if (!burnerOn) {
      lastSessionVal.current = null;
      setSessionBase({ base: 0, at: Date.now() });
      return;
    }
    if (sessionSensor !== null && sessionSensor !== lastSessionVal.current) {
      lastSessionVal.current = sessionSensor;
      setSessionBase({ base: sessionSensor * 60, at: Date.now() });
    } else if (lastSessionVal.current === null) {
      lastSessionVal.current = sessionSensor ?? 0;
      setSessionBase({ base: (sessionSensor ?? 0) * 60, at: Date.now() });
    }
  }, [burnerOn, sessionSensor]);

  const sessionSec = burnerOn
    ? Math.max(0, sessionBase.base + (Date.now() - sessionBase.at) / 1000)
    : 0;

  // Kachel-Zeilen
  const kwhToday = num("kwh_heute");
  const costToday = num("kosten_heute");
  const cyclesToday = num("taktungen_heute");
  const runtimeToday = num("laufzeit_heute");

  const kwhMonth = num("kwh_monat");
  const costMonth = num("kosten_monat");
  const cyclesMonth = num("taktungen_monat");
  const runtimeMonth = num("laufzeit_monat");

  const kwhTotal = num("kwh_gesamt");
  const costTotal = num("kosten_gesamt");
  const cyclesTotal = num("taktungen_gesamt");
  const runtimeTotal = num("laufzeit_gesamt");

  const volToday = num("volumen_heute");
  const volMonth = num("volumen_monat");
  const volTotal = num("volumen_gesamt");
  const volUnit =
    unitOf("volumen_heute") ||
    unitOf("volumen_monat") ||
    unitOf("volumen_gesamt") ||
    fuelUnitAttr;

  const tilesToday = [
    { label: strings.runtime, value: fmtMinutes(runtimeToday) },
    {
      label: strings.energy,
      value: kwhToday == null ? "–" : nf(kwhToday, 2),
      unit: kwhToday == null ? "" : "kWh",
    },
    {
      label: strings.cost,
      value: costToday == null ? "–" : nf(costToday, 2),
      unit: costToday == null ? "" : "€",
    },
    {
      label: strings.starts,
      value: cyclesToday == null ? "–" : nf(cyclesToday, 0),
    },
  ];

  const tilesMonth = [
    { label: strings.runtime, value: fmtHours(runtimeMonth) },
    {
      label: strings.energy,
      value: kwhMonth == null ? "–" : nf(kwhMonth, 2),
      unit: kwhMonth == null ? "" : "kWh",
    },
    {
      label: strings.cost,
      value: costMonth == null ? "–" : nf(costMonth, 2),
      unit: costMonth == null ? "" : "€",
    },
    {
      label: strings.starts,
      value: cyclesMonth == null ? "–" : nf(cyclesMonth, 0),
    },
  ];

  const tilesTotal = [
    { label: strings.runtime, value: fmtHours(runtimeTotal) },
    {
      label: strings.energy,
      value: kwhTotal == null ? "–" : nf(kwhTotal, 2),
      unit: kwhTotal == null ? "" : "kWh",
    },
    {
      label: strings.cost,
      value: costTotal == null ? "–" : nf(costTotal, 2),
      unit: costTotal == null ? "" : "€",
    },
    {
      label: strings.starts,
      value: cyclesTotal == null ? "–" : nf(cyclesTotal, 0),
    },
  ];

  const fmtVol = (value) =>
    value == null ? "–" : `${nf(value, 1)} ${volUnit}`.trim();

  // Zustände: laden / fehlgeschlagen / keine Geräte.
  // Bei manuell konfigurierten Entities ist keine Auto-Erkennung nötig.
  if (failed && !manual) {
    return (
      <ha-card>
        <div className="hw-error">
          <div>{strings.loadError}</div>
          <div className="hw-hint">{strings.loadErrorHint}</div>
          <code>entities: {`{ status: sensor.…, temperatur: sensor.… }`}</code>
        </div>
      </ha-card>
    );
  }

  if (!devices && !manual) {
    return (
      <ha-card>
        <div className="hw-placeholder">{strings.loading}</div>
      </ha-card>
    );
  }

  if (devices && devices.length === 0 && !manual) {
    return (
      <ha-card>
        <div className="hw-placeholder">
          <div>{strings.noDevice}</div>
          <div className="hw-hint">{strings.noDeviceHint}</div>
        </div>
      </ha-card>
    );
  }

  const title = config.title || (device && device.name) || "HeizungsWächter";
  const statusLabel = sensorOffline
    ? strings.sensorOffline
    : burnerOn
      ? strings.burning
      : hasStatusEntity
        ? strings.off
        : strings.noStatus;

  return (
    <ha-card>
      <div className="hw-body">
        <div className="hw-header">
          <div className="hw-title">
            <FlameIcon on={burnerOn} />
            <span>{title}</span>
          </div>
          <div
            className={`hw-chip${burnerOn ? " on" : ""}${
              sensorOffline ? " offline" : ""
            }`}
            role="status"
            aria-live="polite"
          >
            <span className="hw-dot" aria-hidden="true" />
            <span>{statusLabel}</span>
          </div>
        </div>

        {/* Geräte-Umschalter, falls mehrere HeizungsWächter eingerichtet sind */}
        {!manual && !config.device && devices && devices.length > 1 && (
          <div
            className="hw-device-picker"
            role="group"
            aria-label={strings.devicePicker}
          >
            {devices.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`hw-device${
                  device && d.id === device.id ? " active" : ""
                }`}
                aria-pressed={Boolean(device && d.id === device.id)}
                onClick={() => setSelectedId(d.id)}
              >
                {d.name}
              </button>
            ))}
          </div>
        )}

        <div className="hw-hero">
          <div className="hw-temp-block">
            <div className="hw-temp-label">{strings.flue}</div>
            <div className="hw-temp">
              <span className="hw-temp-value">
                {temp == null ? "–" : nf(temp, 1)}
              </span>
              <span className="hw-temp-unit">{tempUnit}</span>
            </div>
          </div>
          <div className="hw-meta">
            {threshold != null && (
              <div className="hw-sub">
                {strings.threshold} <strong>{nf(threshold, 0)} °C</strong>
              </div>
            )}
            {powerKw != null && (
              <div className="hw-sub">
                {strings.burnerPower}{" "}
                <strong>{nf(powerKw, 1)} kW</strong>
              </div>
            )}
            {burnerOn && (
              <div className="hw-session">
                {strings.burningFor} <strong>{fmtSession(sessionSec)}</strong>
              </div>
            )}
          </div>
        </div>

        {gaugePct != null && (
          <div
            className="hw-gauge"
            role="progressbar"
            aria-label={strings.gaugeAria}
            aria-valuemin={0}
            aria-valuemax={threshold}
            aria-valuenow={tempC == null ? undefined : Math.round(tempC * 10) / 10}
          >
            <div
              className={`hw-gauge-fill${gaugePct >= 85 ? " hot" : ""}`}
              style={{ width: `${Math.round(gaugePct)}%` }}
            />
          </div>
        )}

        <TileRow title={strings.today} tiles={tilesToday} />
        <TileRow title={strings.month} tiles={tilesMonth} />
        <TileRow title={strings.total} tiles={tilesTotal} />

        <div className="hw-footer">
          <div className="hw-fuel">
            <span>{strings.fuelToday}</span>
            <strong>{fmtVol(volToday)}</strong>
          </div>
          <div className="hw-fuel">
            <span>{strings.fuelMonth}</span>
            <strong>{fmtVol(volMonth)}</strong>
          </div>
          <div className="hw-fuel">
            <span>{strings.fuelTotal}</span>
            <strong>{fmtVol(volTotal)}</strong>
          </div>
        </div>
      </div>
    </ha-card>
  );
}

export default Card;
