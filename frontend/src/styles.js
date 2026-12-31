// Styles für die Shadow-DOM der Card.
// Verwendet HA-Theme-Variablen, damit die Card in hell/dunkel und
// jedem Theme automatisch passt.
const STYLES = `
:host {
  display: block;
}

ha-card {
  padding: 16px;
  color: var(--primary-text-color);
  --hw-accent: #ff7a3d;
  --hw-accent-soft: #ffb15c;
  --hw-accent-dim: rgba(255, 122, 61, 0.14);
  --hw-muted: var(--secondary-text-color, #8b949e);
  --hw-divider: var(--divider-color, rgba(127, 127, 127, 0.22));
  --hw-tile-bg: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
}

.hw-body {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ── Kopfzeile ─────────────────────────────────────────────── */
.hw-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.hw-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.05em;
  font-weight: 600;
  letter-spacing: 0.01em;
  min-width: 0;
}

.hw-title span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hw-flame {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  fill: var(--hw-muted);
  transition: fill 0.4s ease, filter 0.4s ease;
}

.hw-flame.on {
  fill: var(--hw-accent);
  filter: drop-shadow(0 0 6px rgba(255, 122, 61, 0.45));
  animation: hw-flicker 1.6s ease-in-out infinite;
}

@keyframes hw-flicker {
  0%, 100% { transform: scale(1); opacity: 0.95; }
  30%      { transform: scale(1.07); opacity: 1; }
  60%      { transform: scale(0.97); opacity: 0.88; }
}

.hw-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.78em;
  font-weight: 600;
  line-height: 1.2;
  background: var(--hw-tile-bg);
  color: var(--hw-muted);
  white-space: nowrap;
  transition: background 0.25s ease, color 0.25s ease;
}

.hw-chip .hw-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

.hw-chip.on {
  background: var(--hw-accent-dim);
  color: var(--hw-accent);
}

.hw-chip.on .hw-dot {
  animation: hw-pulse 1.6s ease-in-out infinite;
}

.hw-chip.offline {
  background: var(--error-color, #f44336);
  color: #fff;
}

@keyframes hw-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.35; }
}

/* ── Geräte-Umschalter ─────────────────────────────────────── */
.hw-device-picker {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.hw-device {
  font: inherit;
  font-size: 0.8em;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--hw-divider);
  background: transparent;
  color: var(--hw-muted);
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.hw-device:hover {
  color: var(--primary-text-color);
}

.hw-device:focus-visible {
  outline: 2px solid var(--hw-accent);
  outline-offset: 2px;
}

.hw-device.active {
  background: var(--hw-accent-dim);
  border-color: transparent;
  color: var(--hw-accent);
}

/* ── Temperatur-Hero ───────────────────────────────────────── */
.hw-hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.hw-temp-block {
  min-width: 0;
}

.hw-temp-label {
  font-size: 0.72em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--hw-muted);
}

.hw-temp {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-top: 2px;
}

.hw-temp-value {
  font-size: 2.4em;
  font-size: clamp(1.9rem, 11cqi, 2.7rem);
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.hw-temp-unit {
  font-size: 1.05em;
  font-weight: 600;
  color: var(--hw-muted);
}

.hw-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  min-width: 0;
  text-align: right;
}

.hw-sub {
  font-size: 0.78em;
  color: var(--hw-muted);
  white-space: nowrap;
}

.hw-sub strong {
  color: var(--primary-text-color);
  font-weight: 600;
}

.hw-session {
  margin-top: 2px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--hw-accent-dim);
  color: var(--hw-accent);
  font-size: 0.78em;
  font-weight: 600;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.hw-session strong {
  font-weight: 700;
}

/* ── Temperatur-Gauge ──────────────────────────────────────── */
.hw-gauge {
  height: 8px;
  border-radius: 999px;
  background: var(--hw-tile-bg);
  overflow: hidden;
}

.hw-gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--hw-accent), var(--hw-accent-soft));
  transition: width 0.6s ease;
}

.hw-gauge-fill.hot {
  background: linear-gradient(
    90deg,
    var(--hw-accent-soft),
    var(--error-color, #f44336)
  );
}

/* ── Sektionen / Kacheln ───────────────────────────────────── */
.hw-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.hw-section-title {
  font-size: 0.7em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--hw-muted);
}

.hw-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.hw-tile {
  background: var(--hw-tile-bg);
  border-radius: 12px;
  padding: 9px 10px;
  min-width: 0;
  transition: background 0.2s ease;
}

.hw-tile-label {
  font-size: 0.7em;
  font-weight: 600;
  color: var(--hw-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hw-tile-value {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 3px;
  margin-top: 2px;
  font-size: 1.04em;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.hw-tile-num {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.hw-tile-unit {
  font-size: 0.7em;
  font-weight: 600;
  color: var(--hw-muted);
  white-space: nowrap;
}

/* ── Fußzeile (Brennstoff) ─────────────────────────────────── */
.hw-footer {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--hw-divider);
  flex-wrap: wrap;
}

.hw-fuel {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  font-size: 0.74em;
  color: var(--hw-muted);
}

.hw-fuel strong {
  color: var(--primary-text-color);
  font-weight: 600;
  font-size: 1.08em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* ── Zustände: Laden / Fehler / leer ───────────────────────── */
.hw-placeholder {
  padding: 20px 4px;
  text-align: center;
  color: var(--hw-muted);
  font-size: 0.9em;
  line-height: 1.5;
}

.hw-hint {
  margin-top: 4px;
  font-size: 0.9em;
  opacity: 0.85;
}

.hw-error {
  padding: 14px 4px;
  text-align: center;
  color: var(--error-color, #f44336);
  font-size: 0.9em;
  line-height: 1.5;
}

.hw-error code {
  display: inline-block;
  margin-top: 6px;
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--hw-tile-bg);
  color: var(--primary-text-color);
  font-size: 0.9em;
  white-space: normal;
  word-break: break-word;
}

/* ── Responsiv (Container-Query) ───────────────────────────── */
@container (max-width: 360px) {
  .hw-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (max-width: 280px) {
  .hw-hero {
    flex-direction: column;
    align-items: flex-start;
  }

  .hw-meta {
    align-items: flex-start;
    text-align: left;
  }

  .hw-footer {
    flex-direction: column;
    gap: 4px;
  }

  .hw-fuel {
    flex-direction: row;
    justify-content: space-between;
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hw-flame.on,
  .hw-chip.on .hw-dot {
    animation: none;
  }

  .hw-flame,
  .hw-chip,
  .hw-device,
  .hw-tile,
  .hw-gauge-fill {
    transition: none;
  }
}
`;

export default STYLES;
