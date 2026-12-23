// SPDX-License-Identifier: MIT
// Zero-dependency HTML5 Canvas charts for 7-day Soil Moisture / Irrigation & Solar / Biodiversity Index.

import type { BioHubSample } from '../sim/biohubModel.ts';

function getCssVar(name: string, fallback: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export function drawSoilChart(
  canvas: HTMLCanvasElement,
  samples: BioHubSample[],
  dryStartPct: number,
  hoverIdx: number | null
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx || samples.length === 0) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(300, Math.round(rect.width));
  const h = 210;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const pad = { l: 42, r: 16, t: 16, b: 28 };
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;

  const surface = getCssVar('--surface', '#ffffff');
  const border = getCssVar('--border', '#cbd5e1');
  const muted = getCssVar('--muted', '#64748b');

  ctx.fillStyle = surface;
  ctx.fillRect(0, 0, w, h);

  // Horizontal grid lines (0..100%)
  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = muted;
  for (const pct of [0, 25, 50, 75, 100]) {
    const y = pad.t + plotH * (1 - pct / 100);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(`${pct}%`, 6, y + 4);
  }

  // Dry start threshold dashed line
  const yDry = pad.t + plotH * (1 - dryStartPct / 100);
  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#d97706';
  ctx.beginPath();
  ctx.moveTo(pad.l, yDry);
  ctx.lineTo(w - pad.r, yDry);
  ctx.stroke();
  ctx.restore();

  const xAt = (idx: number) => pad.l + (idx / (samples.length - 1)) * plotW;

  // Rain & Valve bars
  samples.forEach((s, idx) => {
    const x = xAt(idx);
    if (s.rainMm > 0) {
      ctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
      ctx.fillRect(x - 2, pad.t, 4, plotH);
    }
    if (s.valveOn) {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.65)';
      ctx.fillRect(x - 2.5, pad.t + plotH - 22, 5, 22);
    }
  });

  // Soil moisture curve
  ctx.strokeStyle = '#059669';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  samples.forEach((s, idx) => {
    const x = xAt(idx);
    const y = pad.t + plotH * (1 - s.soilPct / 100);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Day labels
  const totalDays = Math.ceil(samples[samples.length - 1].hour / 24);
  ctx.fillStyle = muted;
  for (let d = 0; d <= totalDays; d++) {
    const x = pad.l + (d / totalDays) * plotW;
    ctx.fillText(`D${d}`, Math.min(w - 22, x - 6), h - 8);
  }

  if (hoverIdx !== null && samples[hoverIdx]) {
    const x = xAt(hoverIdx);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, pad.t);
    ctx.lineTo(x, pad.t + plotH);
    ctx.stroke();
  }
}

export function drawBioSolarChart(
  canvas: HTMLCanvasElement,
  samples: BioHubSample[],
  hoverIdx: number | null
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx || samples.length === 0) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(300, Math.round(rect.width));
  const h = 190;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const pad = { l: 42, r: 16, t: 14, b: 26 };
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;

  const surface = getCssVar('--surface', '#ffffff');
  const border = getCssVar('--border', '#cbd5e1');
  const muted = getCssVar('--muted', '#64748b');

  ctx.fillStyle = surface;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = muted;
  for (const v of [0, 50, 100]) {
    const y = pad.t + plotH * (1 - v / 100);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(`${v}`, 12, y + 4);
  }

  const xAt = (idx: number) => pad.l + (idx / (samples.length - 1)) * plotW;

  // Battery SOC % (purple)
  ctx.strokeStyle = '#7c3aed';
  ctx.lineWidth = 2;
  ctx.beginPath();
  samples.forEach((s, idx) => {
    const x = xAt(idx);
    const y = pad.t + plotH * (1 - s.batSoc);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Acoustic Biodiversity Index 0..100 (amber-orange)
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.beginPath();
  samples.forEach((s, idx) => {
    const x = xAt(idx);
    const y = pad.t + plotH * (1 - s.bioIdx / 100);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  const totalDays = Math.ceil(samples[samples.length - 1].hour / 24);
  ctx.fillStyle = muted;
  for (let d = 0; d <= totalDays; d++) {
    const x = pad.l + (d / totalDays) * plotW;
    ctx.fillText(`D${d}`, Math.min(w - 22, x - 6), h - 8);
  }

  if (hoverIdx !== null && samples[hoverIdx]) {
    const x = xAt(hoverIdx);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, pad.t);
    ctx.lineTo(x, pad.t + plotH);
    ctx.stroke();
  }
}
