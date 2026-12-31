# 🔥 HeizungsWächter

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration)
[![GitHub release](https://img.shields.io/github/release/HatchetMan111/HeizungsWaechter.svg)](https://github.com/HatchetMan111/HeizungsWaechter/releases)

**Home Assistant Custom Integration** zur Überwachung von Gas-, Öl- und Fossil-Heizungen.  
Funktioniert mit jedem Zigbee-Thermometer in der Messbohrung des Ofenrohrs – empfohlen: **SONOFF SNZB-02LD IP65**.

![HeizungsWächter Lovelace-Card](docs/preview.png)

---

## ✨ Funktionen

| Sensor | Einheit | Beschreibung |
|--------|---------|-------------|
| 🔥 Brenner Status | AN/AUS | Erkennt ob die Heizung brennt |
| 🌡️ Ofenrohr Temperatur | °C | Live-Temperatur vom Zigbee-Sensor |
| ⏱️ Aktuelle Laufzeit | min | Laufende Session-Dauer |
| ⏱️ Laufzeit Heute / Monat / Gesamt | min/h | Akkumulierte Brennerlaufzeit |
| ⚡ Verbrauch Heute / Monat / Gesamt | kWh | Berechneter Brennstoff-Energieverbrauch |
| 💶 Kosten Heute / Monat / Gesamt | € | Heizkosten in Euro |
| 🔁 Taktungen Heute / Monat / Gesamt | – | Zähler der Brennerstarts |
| 🛢️ Brennstoff Heute / Monat / Gesamt | L / m³ / kg | Volumen bzw. Masse je Brennstoff |

---

## 🖼️ Lovelace-Card (automatisch geladen)

Die Integration bringt eine eigene **Dashboard-Card mit** (React, gebaut mit Vite).
Sie wird beim Start der Integration automatisch registriert – **kein manueller
Ressourcen-Schritt in HACS/Lovelace nötig**. Einfach HA einmal neu laden (Browser-Refresh).

Card hinzufügen über den Dashboard-Editor (**Karte hinzufügen → Benutzerdefiniert: HeizungsWächter**)
oder per YAML:

```yaml
type: custom:heizungswaechter-card
```

Die Card findet ihre Sensoren **automatisch über die Geräte-Registry** – keine Konfiguration nötig.
Bei mehreren Heizungen oder Sonderfällen stehen Optionen bereit:

```yaml
type: custom:heizungswaechter-card
title: "Ölheizung Keller"     # eigenen Titel anzeigen
device: "HeizungsWächter"     # Geräte-Name oder -ID bei mehreren Anlagen
# Alternativ: Entities manuell zuweisen (überschreibt Auto-Erkennung)
entities:
  status: sensor.ofen_status
  temperatur: sensor.ofen_temperatur
  laufzeit_aktuell: sensor.ofen_laufzeit_aktuell
  # … weitere Suffixe: laufzeit_heute/monat/gesamt, kwh_*, kosten_*, taktungen_*, volumen_*
```

**Features der Card:** animierter Flammen-Status, live tickende Session-Laufzeit,
Temperatur-Gauge Richtung Schwellwert, Kacheln für Heute / Monat / Gesamt,
Brennstoffverbrauch, Geräte-Umschalter bei mehreren HeizungsWächter-Geräten,
dunkel/hell-fähig via HA-Theme-Variablen, responsiv (Container-Query),
`prefers-reduced-motion`-Unterstützung.

### Card selbst bauen

Der React/Vite-Quellcode liegt in [`frontend/`](frontend/):

```bash
cd frontend
npm install
npm run build        # baut nach custom_components/heizungswaechter/www/
```

Das fertige `heizungswaechter-card.js` ist im Repo enthalten – Endnutzer brauchen
kein Node. Die Integration serviert die Datei unter
`/heizungswaechter/heizungswaechter-card.js` und lädt sie via `add_extra_js_url`.

---

## 📦 Installation

> **Voraussetzung:** Home Assistant **2024.12 oder neuer** (wird von HACS geprüft).

Welcher Weg passt, hängt von der Home-Assistant-Version ab:

| Home Assistant | Installationsweg |
|----------------|------------------|
| **2026.11 oder neuer** | Integrierter **Marketplace** (HACS wird nicht mehr benötigt; ab 2026.12 wird ein altes HACS beim Start migriert/entfernt) |
| **2024.12 – 2026.10** | **HACS 2.x** |

### Weg A – Marketplace (Home Assistant 2026.11+)

1. In Home Assistant links in der Seitenleiste **Entdecken** (Marketplace) öffnen
2. Oben rechts auf **Über Link hinzufügen** klicken
3. Den Hinweisdialog bestätigen: **„Ich bin mir der Risiken bewusst und stimme zu“** anhaken → **Fortfahren**
4. Im Dialog **Über einen GitHub-Link hinzufügen**:
   - Falls noch keine GitHub-Verbindung besteht, **GitHub verbinden** wählen und den angezeigten Code unter `https://github.com/login/device` eingeben
   - Als GitHub-Link `https://github.com/HatchetMan111/HeizungsWaechter` eintragen
   - **Hinzufügen** klicken – die Kategorie wird automatisch als **Integration** erkannt
5. Unter **Entdecken** nach **HeizungsWächter** suchen und **installieren**
6. Home Assistant **neu starten**

### Weg B – HACS (Home Assistant 2024.12 – 2026.10)

1. **HACS 2.x** in Home Assistant einrichten (HACS verbindet sich beim Setup per GitHub-Device-Code mit deinem GitHub-Konto)
2. HACS öffnen → **Integrationen**
3. Oben rechts auf **⋮ (drei Punkte)** → **Eigene Repositories**
4. Eintragen:
   - **URL:** `https://github.com/HatchetMan111/HeizungsWaechter`
   - **Kategorie:** `Integration`
5. **Hinzufügen** klicken
6. Nach **HeizungsWächter** suchen → **Herunterladen** → Home Assistant **neu starten**

> **Hinweis:** HACS installiert immer das neueste GitHub-**Release** (nicht den `main`-Branch).
> Das aktuelle Release ist **v1.4.0** – ältere Releases (z. B. v1.2.0) enthalten diesen Stand nicht.
> Falls HACS noch eine alte Version anzeigt: Repository in HACS aktualisieren/refreshen und erneut herunterladen.

### Integration einrichten

1. **Einstellungen → Geräte & Dienste → + Integration hinzufügen**
2. Nach **"HeizungsWächter"** suchen
3. Konfigurationsformular ausfüllen

Der Temperatursensor lässt sich später jederzeit unter
**Einstellungen → Geräte & Dienste → HeizungsWächter → Konfigurieren** ändern.
Nach einem Brennstoffwechsel werden Einheit und Device-Class der Volumensensoren
automatisch korrigiert (z. B. `L` → `m³` bei Erdgas).

---

## 🧮 Verbrauchsberechnung

Die Brennerleistung vom Typenschild ist die **Nennwärmeleistung** (Abgabe).
Der Brennstoffverbrauch ergibt sich daraus über den Wirkungsgrad:

```
Verbrauch [kWh] = Leistung [kW] × Zeit [h] ÷ Wirkungsgrad
```

| Brennstoff | Heizwert | Beispielrechnung |
|-----------|---------|-----------------|
| Heizöl EL | ~10 kWh/L | 1,00 €/L ÷ 10 = **0,10 €/kWh** |
| Erdgas H | ~10 kWh/m³ | direkt in €/kWh angeben |
| Flüssiggas | ~12,8 kWh/kg | 1,50 €/kg ÷ 12,8 = **0,12 €/kWh** |
| Pellets | ~4,8 kWh/kg | 0,35 €/kg ÷ 4,8 = **0,07 €/kWh** |

---

## 🔩 Physische Installation

Das SONOFF SNZB-02LD IP65 Thermometer wird einfach in die vorhandene Messbohrung (Schornsteinfeger-Bohrung) im Ofenrohr gesteckt.

---

## 🧪 Live-Test (31.12.2026)

Getestet auf einem Proxmox-VE-Host in einem Debian-13-LXC (`ha-test`, `10.120.1.56`) mit zwei Home-Assistant-Containern:

- **HA 2026.12.4 – Marketplace:** Benutzerdefiniertes Repository per GitHub-Link hinzugefügt, Kategorie `integration` automatisch erkannt, **v1.4.0** installiert, HA neu gestartet, Integration per Config-Flow eingerichtet → 18 Entitäten. Brennerzyklus simuliert (AN bei 75 °C, AUS bei 40 °C): Status, Taktungen, Laufzeit, kWh, Kosten und Volumen korrekt; Brennstoffwechsel in den Optionen (`Heizöl` → `Erdgas` → `Heizöl`) aktualisiert die Volumensensoren auf `m³ gas` bzw. `L volume`; doppelter Temperatursensor wird mit `sensor_in_use` abgelehnt. Card wurde automatisch geladen und im Dashboard live gerendert.
- **HA 2026.10.0 – HACS 2.0.5:** Eigenes Repository hinzugefügt, Release **v1.4.0** heruntergeladen, HA neu gestartet, Integration eingerichtet → 18 Entitäten; Brennerzyklus und Card-Rendering funktionieren. HACS-Refresh vor dem Download war nötig, damit das neue Release v1.4.0 erscheint.
- **Automatische Tests:** `pytest` mit 13 Regressionstests grün, `ruff` und `py_compile` ohne Befund.

---

## 📋 Changelog

### 1.4.0
- 🐛 **Kritischer Fix:** `Store.async_delay_save` ist synchron – der bisherige `async_create_task`-Aufruf warf bei jedem Schreibvorgang einen `TypeError` und konnte Zustandswechsel/Sensor-Updates abbrechen
- 🐛 **Kritischer Fix Card:** Auto-Erkennung nutzte den nicht existierenden WebSocket-Befehl `config/entities/get` → jetzt `config/entity_registry/list`; Card findet Geräte wieder automatisch
- 🐛 **Fix:** Kosten-Sensoren auf `state_class: total` mit `last_reset` umgestellt (für `device_class: monetary` war `total_increasing` unzulässig und erzeugte HA-Warnungen)
- 🐛 **Fix:** Tages-/Monats-Rollover teilt eine laufende Brennersession korrekt an Mitternacht bzw. Monatsgrenze (Laufzeit vor Mitternacht fiel vorher komplett in den neuen Tag)
- 🐛 **Fix:** Sensor-Ausfall (`unavailable`/`unknown`) zählt die Offline-Zeit nicht mehr als Laufzeit; Status-/Temperatursensor werden währenddessen als `unavailable` markiert (Card zeigt „Sensor offline"), nach Rückkehr kein Phantom-Brennerstart
- 🐛 **Fix:** Laufende Session überlebt HA-Neustart/Reload/Options-Änderung (Startzeit + Abrechnungsstand werden persistiert, Downtime-Lücke wird nicht gezählt)
- 🐛 **Fix:** Optionen-Flow prüft Duplikate jetzt über `data + options` (vorher konnten zwei Instanzen nach Sensorwechsel denselben Sensor überwachen); Sensor-Existenz wird auch in den Optionen geprüft
- 🐛 **Fix:** Options-Änderungen laden die Integration neu, damit Einheit/Name/Device-Class der Verbrauchssensoren und das Geräte-Modell aktualisiert werden
- 🐛 **Fix:** Nach einem Brennstoffwechsel in den Optionen werden Einheit und Device-Class der Volumensensoren in der Entity-Registry zurückgesetzt (vorher blieben z. B. `418 L` statt `0,418 m³` bei Erdgas stehen)
- 🐛 **Fix:** °F-/Kelvin-Quellsensoren werden für Schwellwert, Gauge und Temperatursensor korrekt nach °C umgerechnet
- 🐛 **Fix:** Timer-Lücke beim Session-Ticker, leeres `entities:`-Mapping, Rundung „60 min" und doppeltes Laden der Card abgesichert
- ✨ **Dev/HACS:** Entity-Namen über `has_entity_name` + Übersetzungen (DE/EN), `config_entry_only_config_schema`, korrekte Device-Classes für Volumen/Masse, Brand-Icons, `LICENSE`, `integration_type: device`, Mindestversion HA 2024.12, `hacs.json` bereinigt (unzulässiges `description`-Feld entfernt)
- ✨ **UI:** überarbeitete Card (Hero-Temperatur, Gauge mit ARIA, Brennstoff-Fußzeile Heute/Monat/Gesamt, DE/EN-Texte, Fokus-Styles, bessere responsive Darstellung); rendert nur noch bei relevanten Entity-Änderungen (kein Re-Render bei jedem HA-State-Update)

### 1.3.1
- 🐛 **Fix Card:** Laufzeit-Rundung „1 h 60 min" → korrekt „2 h 0 min"
- 🐛 **Fix Card:** Sekundentakt läuft nur noch bei brennendem Brenner (weniger Re-Renders), Intl-Formatter werden gecacht
- 🐛 **Fix Card:** Fehlgeschlagene Geräte-Erkennung wird jetzt automatisch wiederholt (Retry + Reconnect), Chip zeigt „Kein Status" statt fälschlich „Aus", Temperatur-Einheit kommt aus dem Sensor
- ✨ **Neu Card:** Temperatur-Gauge Richtung Schwellwert (Rot-Verlauf ab 85 %), Brennerleistung im Header, Geräte-Umschalter bei mehreren HeizungsWächter-Geräten

### 1.3.0
- 🖼️ **Neue Lovelace-Card** (React + Vite): automatische Entity-Erkennung, Live-Session-Ticker, Theme-Unterstützung
- 🐛 **Fix:** Integration lud nicht (`HeizungCoordinator` → `HeizungsWaechterCoordinator` Import-Fehler)
- 🐛 **Fix:** Verbrauchsformel korrigiert – `Leistung × Zeit ÷ Wirkungsgrad` statt `× Wirkungsgrad` (Kosten/Volumen waren zu niedrig)
- 🐛 **Fix:** Optionen-Flow auf HA ≥ 2024.11-Pattern umgestellt (`self.config_entry`, kein Konstruktor-Argument)
- ⚡ Zähler-Persistenz mit debounced Store-Writes (`async_delay_save`), verlässlich auch bei HA-Neustart
- ⚡ Brenner-Zustand wird persistiert – kein Phantom-„Brennerstart" mehr nach HA-Reboot mitten in der Brennphase
- ⚡ Minütlicher Takt: Tages-/Monats-Rollover und Session-Zeit laufen auch ohne Temperaturreports weiter
- ✨ Temperatursensor ist jetzt in den Optionen nachträglich änderbar
- ✨ Status-Sensor als `device_class: enum`, Device-Version aus zentraler Konstante

### 1.2.0
- Volumen-/Massesensoren je Brennstoff (L / m³ / kg), Erdgas mit `device_class: gas`

### 1.1.0
- Config-Flow, Optionen-Flow, Übersetzungen DE/EN

---

## 📄 Lizenz

MIT License – © 2024–2026 [HatchetMan111](https://github.com/HatchetMan111)
