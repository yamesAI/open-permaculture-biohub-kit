// SPDX-License-Identifier: MIT
// Main entry for Open Solar Permaculture & Biodiversity Hub Simulator + Beginner Portal.

import './style.css';
import {
  buildSdgImpactJson,
  PRESETS,
  runBioHubSim,
  type BioHubSimParams,
  type BioHubSimResult,
  type FaultMode,
  type HabitatTier,
} from './sim/biohubModel.ts';
import {
  BIOHUB_SHOP_CARDS,
  PHOTO_SAFETY_PROMPT,
  renderLivePermacultureTip,
  renderShopkeeperCardsHtml,
  type SkillTier,
} from './ui/beginnerGuide.ts';
import { drawBioSolarChart, drawSoilChart } from './ui/charts.ts';
import { renderBioHubLiveSvg } from './ui/liveVisual.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

let params: BioHubSimParams = { ...PRESETS.med_mulched.params };
let lastResult: BioHubSimResult = runBioHubSim(params);
let hoverIdx: number | null = null;
let skillFilter: SkillTier = 'all';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function syncInputsFromParams() {
  $<HTMLInputElement>('in-mulch').value = String(params.mulchCm);
  $<HTMLOutputElement>('out-mulch').textContent = `${params.mulchCm} cm`;

  $<HTMLInputElement>('in-dry').value = String(params.dryStartPct);
  $<HTMLOutputElement>('out-dry').textContent = `${params.dryStartPct}%`;

  $<HTMLInputElement>('in-temp').value = String(params.peakTempC);
  $<HTMLOutputElement>('out-temp').textContent = `${params.peakTempC} °C`;

  $<HTMLInputElement>('in-rain').value = String(params.rainMmDay3);
  $<HTMLOutputElement>('out-rain').textContent = `${params.rainMmDay3} mm`;

  $<HTMLInputElement>('in-solar').value = String(params.solarWatts);
  $<HTMLOutputElement>('out-solar').textContent = `${params.solarWatts} W`;

  $<HTMLInputElement>('in-batt').value = String(params.batteryAh);
  $<HTMLOutputElement>('out-batt').textContent = `${params.batteryAh} Ah`;

  $<HTMLInputElement>('in-clouds').value = String(params.cloudyDays);
  $<HTMLOutputElement>('out-clouds').textContent = `${params.cloudyDays} d`;

  $<HTMLSelectElement>('in-habitat').value = params.habitat;
  $<HTMLSelectElement>('in-fault').value = params.fault;
}

function renderAll() {
  lastResult = runBioHubSim(params);
  const r = lastResult;

  $<HTMLElement>('kpi-water').textContent = `${r.waterSavedPct.toFixed(0)}%`;
  $<HTMLElement>('kpi-water-sub').textContent =
    `${r.totalWaterL.toFixed(0)} L used vs ${r.baselineTimerWaterL} L timer`;

  $<HTMLElement>('kpi-soil').textContent = `${r.meanSoilPct.toFixed(1)}%`;
  $<HTMLElement>('kpi-soil-sub').textContent = `VPD ${r.meanVpdKpa.toFixed(2)} kPa avg`;

  $<HTMLElement>('kpi-bio').textContent = `${r.meanBioIdx.toFixed(0)}/100`;
  $<HTMLElement>('kpi-bio-sub').textContent = `2–8 kHz ACI (privacy-safe)`;

  $<HTMLElement>('kpi-batt').textContent = `${r.minBatV.toFixed(2)} V`;
  $<HTMLElement>('kpi-batt-sub').textContent =
    r.minBatV < 12.0 ? 'Low reserve — add solar/Ah' : 'Healthy 12.8 V LiFePO4';

  $<HTMLElement>('kpi-status').textContent = r.faultTriggered ? 'SAFE LOCK' : 'PASS';
  $<HTMLElement>('kpi-status').style.color = r.faultTriggered ? 'var(--accent)' : 'var(--ok)';
  $<HTMLElement>('kpi-status-sub').textContent = r.faultTriggered
    ? 'Fail-safe closed valve on fault'
    : 'Zero floods · No dry-out';

  $<HTMLElement>('telem-sample').textContent = r.lastTelemetryLine;
  $<HTMLElement>('live-permaculture-tip').innerHTML = renderLivePermacultureTip(params, r);
  const svgHost = document.getElementById('live-biohub-svg');
  if (svgHost) svgHost.innerHTML = renderBioHubLiveSvg(params, r);

  drawCharts();
}

function drawCharts() {
  const c1 = $<HTMLCanvasElement>('chart-soil');
  const c2 = $<HTMLCanvasElement>('chart-bio');
  drawSoilChart(c1, lastResult.samples, params.dryStartPct, hoverIdx);
  drawBioSolarChart(c2, lastResult.samples, hoverIdx);

  const scrub = $<HTMLElement>('scrub-readout');
  if (hoverIdx !== null && lastResult.samples[hoverIdx]) {
    const s = lastResult.samples[hoverIdx];
    const day = Math.floor(s.hour / 24) + 1;
    const hh = String(Math.floor(s.hour % 24)).padStart(2, '0');
    const mm = s.hour % 1 >= 0.5 ? '30' : '00';
    scrub.textContent = `Day ${day} ${hh}:${mm} | Soil ${s.soilPct.toFixed(1)}% | Air ${s.airC.toFixed(1)}°C | VPD ${s.vpdKpa.toFixed(2)} kPa | Bio ${s.bioIdx.toFixed(0)}/100 | Batt ${s.batV.toFixed(2)}V | Valve ${s.valveOn ? 'OPEN' : 'CLOSED'} (${s.state}/${s.fault})`;
  } else {
    scrub.textContent = 'Hover or tap charts to inspect any 30-minute window across 7 days.';
  }
}

function renderShopCards() {
  const host = $<HTMLElement>('shopkeeper-cards-host');
  host.innerHTML = renderShopkeeperCardsHtml(skillFilter);
  host.querySelectorAll<HTMLButtonElement>('.copy-card-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const card = BIOHUB_SHOP_CARDS.find((c) => c.id === btn.dataset.cardId);
      if (!card) return;
      const ok = await copyText(`${card.title} (${card.qty})\n${card.clerkScript}\nWatch out: ${card.watchOut}`);
      const prev = btn.textContent;
      btn.textContent = ok ? '✅ Copied!' : 'Copy failed';
      setTimeout(() => {
        btn.textContent = prev;
      }, 1800);
    });
  });
}

function bindEvents() {
  // Preset buttons
  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset!;
      if (!PRESETS[key]) return;
      params = { ...PRESETS[key].params };
      document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      syncInputsFromParams();
      renderAll();
    });
  });

  const bindRange = (id: string, key: keyof BioHubSimParams) => {
    $<HTMLInputElement>(id).addEventListener('input', (e) => {
      (params[key] as number) = Number((e.target as HTMLInputElement).value);
      syncInputsFromParams();
      renderAll();
    });
  };

  bindRange('in-mulch', 'mulchCm');
  bindRange('in-dry', 'dryStartPct');
  bindRange('in-temp', 'peakTempC');
  bindRange('in-rain', 'rainMmDay3');
  bindRange('in-solar', 'solarWatts');
  bindRange('in-batt', 'batteryAh');
  bindRange('in-clouds', 'cloudyDays');

  $<HTMLSelectElement>('in-habitat').addEventListener('change', (e) => {
    params.habitat = (e.target as HTMLSelectElement).value as HabitatTier;
    renderAll();
  });

  $<HTMLSelectElement>('in-fault').addEventListener('change', (e) => {
    params.fault = (e.target as HTMLSelectElement).value as FaultMode;
    renderAll();
  });

  // Canvas hover scrubbing
  for (const id of ['chart-soil', 'chart-bio']) {
    const cv = $<HTMLCanvasElement>(id);
    const onMove = (clientX: number) => {
      const rect = cv.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (clientX - rect.left - 42) / (rect.width - 58)));
      hoverIdx = Math.round(frac * (lastResult.samples.length - 1));
      drawCharts();
    };
    cv.addEventListener('mousemove', (e) => onMove(e.clientX));
    cv.addEventListener('touchmove', (e) => {
      if (e.touches[0]) onMove(e.touches[0].clientX);
    }, { passive: true });
    cv.addEventListener('mouseleave', () => {
      hoverIdx = null;
      drawCharts();
    });
  }

  // Export SDG Impact JSON
  $<HTMLButtonElement>('btn-export-sdg').addEventListener('click', () => {
    const payload = JSON.stringify(buildSdgImpactJson(params, lastResult), null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'biohub-sdg-impact-v1.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // Shopkeeper card filters
  document.querySelectorAll<HTMLButtonElement>('[data-skill-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      skillFilter = (btn.dataset.skillFilter as SkillTier) || 'all';
      document.querySelectorAll<HTMLButtonElement>('[data-skill-filter]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderShopCards();
    });
  });

  $<HTMLButtonElement>('btn-print-cards').addEventListener('click', () => window.print());

  $<HTMLButtonElement>('btn-copy-photo-prompt').addEventListener('click', async () => {
    const btn = $<HTMLButtonElement>('btn-copy-photo-prompt');
    const ok = await copyText(PHOTO_SAFETY_PROMPT);
    const orig = btn.textContent;
    btn.textContent = ok ? '✅ Copied! Paste into Gemini with your wiring photo' : 'Copy failed';
    setTimeout(() => {
      btn.textContent = orig;
    }, 3000);
  });

  // Theme toggle
  $<HTMLButtonElement>('btn-theme').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    drawCharts();
  });

  window.addEventListener('resize', () => drawCharts());
}

syncInputsFromParams();
renderAll();
renderShopCards();
bindEvents();
