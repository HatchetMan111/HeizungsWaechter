import React from "react";
import { createRoot } from "react-dom/client";
import Card from "./Card.jsx";
import STYLES from "./styles.js";

const CARD_TYPE = "heizungswaechter-card";

// Lovelace-Card-Registrierung im Karten-Auswahlmenü (doppeltes Laden vermeiden)
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === CARD_TYPE)) {
  window.customCards.push({
    type: CARD_TYPE,
    name: "HeizungsWächter",
    description:
      "Heizungs-Monitor: Brenner-Status, Ofenrohr-Temperatur, Laufzeit, Verbrauch, Kosten und Taktungen",
    preview: true,
  });
}

class HeizungsWaechterCard extends HTMLElement {
  constructor() {
    super();
    this._hass = null;
    this._config = {};
    this._shadow = null;
    this._reactRoot = null;
    this._entityIds = new Set();
    this._frame = null;
    this._onEntities = this._onEntities.bind(this);
  }

  set hass(hass) {
    const prev = this._hass;
    this._hass = hass;
    if (!this._reactRoot) return;
    if (!prev) {
      this._renderNow();
      return;
    }
    if (
      prev.connected !== hass.connected ||
      prev.language !== hass.language ||
      this._statesChanged(prev, hass)
    ) {
      this._scheduleRender();
    }
  }

  get hass() {
    return this._hass;
  }

  _statesChanged(prev, next) {
    if (this._entityIds.size === 0) return false;
    const prevStates = prev.states || {};
    const nextStates = next.states || {};
    for (const id of this._entityIds) {
      if (prevStates[id] !== nextStates[id]) return true;
    }
    return false;
  }

  _onEntities(ids) {
    this._entityIds = new Set(ids || []);
    // Nach der Discovery einmal mit dem aktuellsten hass-Objekt rendern
    if (this._hass) this._scheduleRender();
  }

  setConfig(config) {
    const parsed = typeof config === "string" ? JSON.parse(config) : config;
    this._config = parsed && typeof parsed === "object" ? parsed : {};
    this._mount();
    this._renderNow();
  }

  connectedCallback() {
    // Falls setConfig vor dem Einhängen kam, ist schon gemountet;
    // sonst jetzt mounten, damit hass sofort rendern kann.
    if (!this._reactRoot) this._mount();
    if (this._hass) this._renderNow();
  }

  disconnectedCallback() {
    if (this._frame !== null) {
      if (typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(this._frame);
      } else {
        clearTimeout(this._frame);
      }
      this._frame = null;
    }
  }

  _mount() {
    if (this._reactRoot) return;
    this._shadow = this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = STYLES;
    this._shadow.appendChild(style);
    const container = document.createElement("div");
    this._shadow.appendChild(container);
    this._reactRoot = createRoot(container);
  }

  _scheduleRender() {
    if (this._frame !== null) return;
    const run = () => {
      this._frame = null;
      this._renderNow();
    };
    if (typeof requestAnimationFrame === "function") {
      this._frame = requestAnimationFrame(run);
    } else {
      this._frame = setTimeout(run, 0);
    }
  }

  _renderNow() {
    if (!this._reactRoot || !this._hass) return;
    this._reactRoot.render(
      React.createElement(Card, {
        hass: this._hass,
        config: this._config,
        onEntities: this._onEntities,
      })
    );
  }

  getCardSize() {
    return 7;
  }

  // Sowohl statisch als auch am Objekt: je nach HA-Version fragt der
  // Sections-Editor die Klassen- oder Objektmethode ab.
  static getGridOptions() {
    return { columns: 6, min_columns: 4, rows: 8, min_rows: 7 };
  }

  getGridOptions() {
    return HeizungsWaechterCard.getGridOptions();
  }

  static getStubConfig() {
    return {};
  }
}

if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, HeizungsWaechterCard);
}
