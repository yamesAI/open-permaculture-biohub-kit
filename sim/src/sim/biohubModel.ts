// SPDX-License-Identifier: MIT
// 7-day (168 h) coupled permaculture soil moisture, drip irrigation, solar LiFePO4,
// VPD plant stress, and dawn/dusk acoustic biodiversity (ACI) simulation model.

export type FaultMode = 'none' | 'soil_open' | 'frost_night';
export type HabitatTier = 'bare' | 'hedgerow' | 'food_forest';

export interface BioHubSimParams {
  days: number;
  mulchCm: number;          // 0..12 cm organic woodchip/straw mulch
  dryStartPct: number;      // 20..45 % moisture threshold to start pulse
  wetStopPct: number;       // 45..70 % target moisture
  maxDailyLiters: number;   // 20..100 L flood cap
  peakTempC: number;        // 12..44 C daytime high
  minRhPct: number;         // 20..75 % afternoon relative humidity
  rainMmDay3: number;       // 0..25 mm rainfall event on Day 3
  solarWatts: number;       // 5..30 W 12 V panel
  batteryAh: number;        // 4..20 Ah 12.8 V LiFePO4
  cloudyDays: number;       // 0..4 consecutive overcast days
  habitat: HabitatTier;     // Pollinator & bird habitat richness
  fault: FaultMode;
}

export interface BioHubSample {
  hour: number;
  soilPct: number;
  airC: number;
  soilC: number;
  rhPct: number;
  vpdKpa: number;
  bioIdx: number;
  valveOn: boolean;
  litersToday: number;
  batV: number;
  batSoc: number;
  solarW: number;
  rainMm: number;
  state: string;
  fault: string;
}

export interface BioHubSimResult {
  samples: BioHubSample[];
  totalWaterL: number;
  baselineTimerWaterL: number;
  waterSavedL: number;
  waterSavedPct: number;
  meanSoilPct: number;
  meanVpdKpa: number;
  meanBioIdx: number;
  minBatV: number;
  totalSolarWh: number;
  co2AvoidedKg: number;
  faultTriggered: boolean;
  lastTelemetryLine: string;
}

export const PRESETS: Record<string, { label: string; params: BioHubSimParams }> = {
  med_mulched: {
    label: 'Mediterranean Permaculture (Mulched)',
    params: {
      days: 7,
      mulchCm: 8,
      dryStartPct: 32,
      wetStopPct: 52,
      maxDailyLiters: 60,
      peakTempC: 31,
      minRhPct: 38,
      rainMmDay3: 6,
      solarWatts: 15,
      batteryAh: 8,
      cloudyDays: 1,
      habitat: 'food_forest',
      fault: 'none',
    },
  },
  arid_heatwave: {
    label: 'Arid Dryland Agroforestry (39 °C)',
    params: {
      days: 7,
      mulchCm: 10,
      dryStartPct: 30,
      wetStopPct: 50,
      maxDailyLiters: 80,
      peakTempC: 39,
      minRhPct: 22,
      rainMmDay3: 0,
      solarWatts: 20,
      batteryAh: 12,
      cloudyDays: 0,
      habitat: 'hedgerow',
      fault: 'none',
    },
  },
  rainy_forest: {
    label: 'Temperate Cloudy Food Forest (3 Cloudy Days)',
    params: {
      days: 7,
      mulchCm: 6,
      dryStartPct: 34,
      wetStopPct: 54,
      maxDailyLiters: 50,
      peakTempC: 21,
      minRhPct: 62,
      rainMmDay3: 18,
      solarWatts: 15,
      batteryAh: 10,
      cloudyDays: 3,
      habitat: 'food_forest',
      fault: 'none',
    },
  },
  fault_probe: {
    label: 'Safety Test: Unplugged Soil Probe',
    params: {
      days: 7,
      mulchCm: 6,
      dryStartPct: 32,
      wetStopPct: 52,
      maxDailyLiters: 60,
      peakTempC: 32,
      minRhPct: 35,
      rainMmDay3: 0,
      solarWatts: 15,
      batteryAh: 8,
      cloudyDays: 0,
      habitat: 'hedgerow',
      fault: 'soil_open',
    },
  },
};

export function computeVpdKpa(airC: number, rhPct: number): number {
  const rh = Math.max(0, Math.min(100, rhPct));
  const es = 0.61078 * Math.exp((17.27 * airC) / (airC + 237.3));
  return Math.max(0, es * (1 - rh / 100));
}

function xorHex(payload: string): string {
  let x = 0;
  for (let i = 0; i < payload.length; i++) {
    x ^= payload.charCodeAt(i);
  }
  return x.toString(16).toUpperCase().padStart(2, '0');
}

export function formatPbhLine(s: BioHubSample): string {
  const ms = Math.round(s.hour * 3600 * 1000);
  const body = `PBH,1,${ms},${s.state},${s.fault},${s.soilPct.toFixed(1)},${s.soilC.toFixed(1)},${s.airC.toFixed(1)},${s.rhPct.toFixed(1)},${s.vpdKpa.toFixed(2)},${s.bioIdx.toFixed(1)},${s.valveOn ? 1 : 0},${s.litersToday.toFixed(1)},${s.batV.toFixed(2)},${s.solarW.toFixed(1)}`;
  return `$${body}*${xorHex(body)}`;
}

export function runBioHubSim(params: BioHubSimParams): BioHubSimResult {
  const dtH = 0.5; // 30-minute step (336 steps for 7 days)
  const totalSteps = Math.round((params.days * 24) / dtH);
  const samples: BioHubSample[] = [];

  // Mulch suppresses surface evaporation up to ~50% at 10-12 cm depth
  const mulchFactor = 1 - Math.min(0.52, params.mulchCm * 0.048);
  const bedWaterCapacityL = 160; // Root-zone active moisture storage (L for 100% span)
  const valveFlowLph = 24; // 12 V drip line manifold ~0.4 L/min * 10 emitters = 24 L/h
  const batteryCapWh = params.batteryAh * 12.8;

  let soilPct = 44;
  let batWh = batteryCapWh * 0.85;
  let litersToday = 0;
  let totalWaterL = 0;
  let totalSolarWh = 0;
  let cooldownH = 0;
  let lowBattLatched = false;
  let faultTriggered = false;

  const habitatBase =
    params.habitat === 'food_forest' ? 68 : params.habitat === 'hedgerow' ? 48 : 24;

  for (let i = 0; i < totalSteps; i++) {
    const hour = i * dtH;
    const dayIndex = Math.floor(hour / 24);
    const tod = hour % 24;

    if (i > 0 && Math.floor(((i - 1) * dtH) / 24) !== dayIndex) {
      litersToday = 0;
    }

    // Diurnal air temperature and relative humidity curve
    const tempSwing = 11;
    const diurnal = Math.sin(((tod - 9) / 24) * Math.PI * 2); // peak ~15:00, trough ~03:00
    let airC = params.peakTempC - tempSwing * 0.5 * (1 - diurnal);
    if (params.fault === 'frost_night' && (tod < 6.5 || tod > 22)) {
      airC = -1.0;
    }
    const rhPct = Math.min(95, Math.max(15, params.minRhPct + 26 * (1 - diurnal) * 0.5));
    const soilC = params.peakTempC - 8 - params.mulchCm * 0.25 + diurnal * 1.4;
    const vpdKpa = computeVpdKpa(airC, rhPct);

    // Solar irradiance curve (sunrise 06:00, sunset 18:00)
    const isCloudyDay = dayIndex >= 2 && dayIndex < 2 + params.cloudyDays;
    const sunElev = tod > 6 && tod < 18 ? Math.sin(((tod - 6) / 12) * Math.PI) : 0;
    const cloudFactor = isCloudyDay ? 0.24 : 0.92;
    const solarW = params.solarWatts * sunElev * cloudFactor;

    // Rain event on Day 3 morning (hours 54..58)
    const rainMm =
      params.rainMmDay3 > 0 && hour >= 54 && hour < 58 ? params.rainMmDay3 / 8 : 0;

    // Dawn chorus (05:30-08:30) and pollinator midday peak (10:00-15:00)
    const dawnPeak = Math.exp(-Math.pow((tod - 6.5) / 1.6, 2)) * 24;
    const beePeak = Math.exp(-Math.pow((tod - 12.5) / 2.8, 2)) * 14 * (rainMm > 0 ? 0.3 : 1);
    const heatPenalty = airC > 36 ? (airC - 36) * 2.5 : 0;
    const moistureBonus = soilPct >= 30 && soilPct <= 65 ? 5 : -6;
    const bioIdx = Math.max(
      5,
      Math.min(98, habitatBase + dawnPeak + beePeak + moistureBonus - heatPenalty)
    );

    // Battery voltage curve for 4S LiFePO4 (12.0..13.5 V flat plateau)
    const batSoc = Math.max(0, Math.min(1, batWh / batteryCapWh));
    const batV =
      batSoc < 0.1
        ? 11.2 + batSoc * 14
        : batSoc > 0.9
          ? 13.3 + (batSoc - 0.9) * 3
          : 12.6 + (batSoc - 0.1) * 0.875;

    if (cooldownH > 0) cooldownH = Math.max(0, cooldownH - dtH);

    // Fail-safe controller state machine (mirrors firmware biohub_core.cpp)
    let state = 'MONITOR';
    let fault = 'NONE';
    let valveOn = false;

    if (params.fault === 'soil_open') {
      state = 'FAULT';
      fault = 'SOIL_OPEN';
      faultTriggered = true;
    } else if (airC <= 2.0 || soilC <= 2.0) {
      state = 'FAULT';
      fault = 'FROST_LOCK';
      faultTriggered = true;
    } else {
      if (batV < 11.8) lowBattLatched = true;
      else if (lowBattLatched && batV >= 12.4) lowBattLatched = false;

      if (lowBattLatched) {
        state = 'LOW_BATT';
        fault = 'LOW_BATT';
        faultTriggered = true;
      } else if (litersToday >= params.maxDailyLiters) {
        state = 'MONITOR';
        fault = 'DAILY_CAP';
      } else if (cooldownH > 0) {
        state = 'COOLDOWN';
      } else if (soilPct < params.dryStartPct) {
        state = 'IRRIGATING';
        valveOn = true;
        // 15-min pulse inside this 30-min step followed by 90-min soak cooldown
        const pulseL = Math.min(valveFlowLph * 0.25, params.maxDailyLiters - litersToday);
        litersToday += pulseL;
        totalWaterL += pulseL;
        soilPct = Math.min(85, soilPct + (pulseL / bedWaterCapacityL) * 100);
        cooldownH = 1.5;
      }
    }

    // Soil water balance: evapotranspiration loss + rain recharge
    const etLossL = (0.38 + vpdKpa * 0.72) * mulchFactor * dtH;
    const rainGainL = rainMm * 3.8; // ~4 m2 bed capture
    soilPct = Math.max(8, Math.min(92, soilPct + ((rainGainL - etLossL) / bedWaterCapacityL) * 100));

    // Solar electrical balance (MCU + sensors ~0.45 W idle; 12 V solenoid ~4.5 W for 15-min pulse)
    const loadW = 0.45 + (valveOn ? 2.25 : 0);
    const netWh = (solarW * 0.85 - loadW) * dtH;
    totalSolarWh += solarW * dtH;
    batWh = Math.max(0, Math.min(batteryCapWh, batWh + netWh));

    samples.push({
      hour,
      soilPct,
      airC,
      soilC,
      rhPct,
      vpdKpa,
      bioIdx,
      valveOn,
      litersToday,
      batV,
      batSoc,
      solarW,
      rainMm,
      state,
      fault,
    });
  }

  // Conventional dumb timer runs 30 min/day regardless of rain or mulch (~32 L/day)
  const baselineTimerWaterL = 32 * params.days;
  const waterSavedL = Math.max(0, baselineTimerWaterL - totalWaterL);
  const waterSavedPct = baselineTimerWaterL > 0 ? (waterSavedL / baselineTimerWaterL) * 100 : 0;
  const n = samples.length || 1;
  const meanSoilPct = samples.reduce((a, s) => a + s.soilPct, 0) / n;
  const meanVpdKpa = samples.reduce((a, s) => a + s.vpdKpa, 0) / n;
  const meanBioIdx = samples.reduce((a, s) => a + s.bioIdx, 0) / n;
  const minBatV = samples.reduce((m, s) => Math.min(m, s.batV), 99);
  const co2AvoidedKg = (totalSolarWh / 1000) * 0.45;
  const lastTelemetryLine = formatPbhLine(samples[samples.length - 1]);

  return {
    samples,
    totalWaterL,
    baselineTimerWaterL,
    waterSavedL,
    waterSavedPct,
    meanSoilPct,
    meanVpdKpa,
    meanBioIdx,
    minBatV,
    totalSolarWh,
    co2AvoidedKg,
    faultTriggered,
    lastTelemetryLine,
  };
}

export function buildSdgImpactJson(params: BioHubSimParams, res: BioHubSimResult) {
  return {
    schema: 'sdg-impact-v1',
    kit: 'open-permaculture-biohub-kit',
    verified: false,
    source: 'modeled_estimate',
    sdgs: ['SDG2', 'SDG6', 'SDG13', 'SDG15'],
    window_hours: params.days * 24,
    water_applied_l: Number(res.totalWaterL.toFixed(2)),
    baseline_timer_water_l: Number(res.baselineTimerWaterL.toFixed(2)),
    water_saved_l: Number(res.waterSavedL.toFixed(2)),
    water_saved_pct: Number(res.waterSavedPct.toFixed(1)),
    mean_soil_moisture_pct: Number(res.meanSoilPct.toFixed(1)),
    mean_vpd_kpa: Number(res.meanVpdKpa.toFixed(2)),
    mean_bio_acoustic_index: Number(res.meanBioIdx.toFixed(1)),
    solar_energy_wh: Number(res.totalSolarWh.toFixed(1)),
    co2_avoided_kg_est: Number(res.co2AvoidedKg.toFixed(3)),
    assumptions: {
      mulch_cm: params.mulchCm,
      baseline_timer_liters_per_day: 32,
      grid_kg_co2_per_kwh: 0.45,
      note: 'Modeled ecological & water estimate only; not a verified water or biodiversity credit.',
    },
  };
}
