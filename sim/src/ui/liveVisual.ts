// SPDX-License-Identifier: MIT
// Interactive live Permaculture Garden, Root-Zone Soil Moisture & Bio-Acoustics SVG for Kit 03.

import type { BioHubSimParams, BioHubSimResult } from '../sim/biohubModel.ts';

export function renderBioHubLiveSvg(params: BioHubSimParams, res: BioHubSimResult): string {
  const soilPct = Math.min(100, Math.max(0, res.meanSoilPct));
  const bioPct = Math.min(100, Math.max(0, res.meanBioIdx));
  const batPct = Math.min(100, Math.max(5, ((res.minBatV - 11.4) / 2.0) * 100));
  const valveColor = res.faultTriggered ? '#dc2626' : '#16a34a';
  const soilColor = soilPct < params.dryStartPct ? '#b45309' : '#0284c7';
  const mulchH = Math.min(20, Math.max(4, params.mulchCm * 1.6));

  return `
  <div style="background:var(--surface-alt); border:1px solid var(--border); border-radius:14px; padding:0.85rem 1rem; margin-bottom:1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.45rem; font-size:0.84rem;">
      <strong>🌱 Live Permaculture Bed, Solar 12 V Brain &amp; Bio-Acoustics Cutaway</strong>
      <span style="color:${valveColor}; font-weight:800;">${res.faultTriggered ? '🛑 FAIL-SAFE NC VALVE LOCKED' : `💧 ${res.waterSavedPct.toFixed(0)}% WATER SAVED VS TIMER`}</span>
    </div>
    <svg viewBox="0 0 560 185" width="100%" role="img" aria-label="Interactive permaculture garden cutaway showing 12V solar panel, root-zone soil moisture, mulch layer, drip line, and bird bio-acoustics">
      <rect x="0" y="0" width="560" height="185" rx="10" fill="var(--surface)" />

      <!-- 12V Solar Panel & Pole -->
      <line x1="66" y1="54" x2="66" y2="128" stroke="#475569" stroke-width="5" />
      <polygon points="26,24 102,16 110,48 34,56" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
      <text x="68" y="38" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e0f2fe">${params.solarWatts}W 12V</text>

      <!-- Weatherproof Brain Box + Battery Bar -->
      <rect x="26" y="72" width="84" height="44" rx="7" fill="var(--surface-alt)" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.8" />
      <text x="68" y="88" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">ESP32 / Pico 2</text>
      <rect x="34" y="96" width="68" height="10" rx="4" fill="currentColor" opacity="0.14" />
      <rect x="34" y="96" width="${(68 * batPct / 100).toFixed(1)}" height="10" rx="4" fill="${res.minBatV < 12.0 ? '#f59e0b' : '#16a34a'}" />
      <text x="68" y="113" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">${res.minBatV.toFixed(2)}V LFP</text>

      <!-- NC Drip Valve + Drip Tube -->
      <rect x="134" y="102" width="38" height="22" rx="5" fill="${valveColor}" />
      <text x="153" y="116" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">NC</text>
      <line x1="172" y1="113" x2="455" y2="113" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round" />

      <!-- Drip droplets when healthy -->
      ${
        !res.faultTriggered
          ? `<g fill="#0ea5e9" opacity="0.85">
              <circle cx="220" cy="123" r="3.2" />
              <circle cx="290" cy="125" r="3.2" />
              <circle cx="360" cy="123" r="3.2" />
              <circle cx="425" cy="125" r="3.2" />
            </g>`
          : ''
      }

      <!-- Garden Plants -->
      <g stroke="#15803d" stroke-width="3" fill="none" stroke-linecap="round">
        <path d="M225 120 Q225 90 212 82 M225 102 Q238 92 246 86" />
        <path d="M310 120 Q310 80 294 70 M310 96 Q326 84 336 74 M310 88 Q310 66 318 58" />
        <path d="M402 120 Q402 92 388 84 M402 104 Q416 94 424 88" />
      </g>

      <!-- Mulch Layer (scales with mulchCm) -->
      <rect x="180" y="${(132 - mulchH).toFixed(1)}" width="295" height="${mulchH.toFixed(1)}" rx="3" fill="#a16207" opacity="0.65" />
      <text x="470" y="${(132 - mulchH + 10).toFixed(1)}" text-anchor="end" font-size="8.5" font-weight="700" fill="#fef3c7">Mulch ${params.mulchCm} cm</text>

      <!-- Root-Zone Soil Cross Section -->
      <rect x="180" y="132" width="295" height="42" rx="5" fill="#78350f" opacity="0.24" stroke="currentColor" stroke-opacity="0.2" />
      <rect x="180" y="${(174 - 42 * (soilPct / 100)).toFixed(1)}" width="295" height="${(42 * (soilPct / 100)).toFixed(1)}" rx="4" fill="${soilColor}" opacity="0.38" />
      <text x="328" y="157" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">Avg Root-Zone Soil Moisture: ${soilPct.toFixed(1)}% (Dry Trigger ${params.dryStartPct}%)</text>

      <!-- Bird & Pollinator 2-8 kHz Bio-Acoustic Rings -->
      <g transform="translate(496, 54)">
        <circle cx="0" cy="0" r="${(16 + bioPct * 0.24).toFixed(1)}" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.55" />
        <circle cx="0" cy="0" r="${(10 + bioPct * 0.14).toFixed(1)}" fill="none" stroke="#10b981" stroke-width="2" opacity="0.8" />
        <circle cx="0" cy="0" r="14" fill="#059669" />
        <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">🐦</text>
        <text x="0" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">ACI ${bioPct.toFixed(0)}/100</text>
        <text x="0" y="57" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.7">2–8 kHz On-Device</text>
      </g>
    </svg>
  </div>`;
}
