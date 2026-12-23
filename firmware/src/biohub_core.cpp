// SPDX-License-Identifier: MIT
// Fail-safe soil irrigation, VPD, acoustic biodiversity scoring, and $PBH,1 framing.

#include "biohub_core.h"

#include <math.h>
#include <stdio.h>

#include "config.h"

BioHubController::BioHubController(const BioHubConfig& cfg)
    : cfg_(cfg),
      state_(STATE_MONITOR),
      fault_(FAULT_NONE),
      pulse_elapsed_s_(0.0f),
      cooldown_remaining_s_(0.0f),
      liters_today_(0.0f),
      low_batt_latched_(false) {}

void BioHubController::reset_daily_budget() {
  liters_today_ = 0.0f;
  if (fault_ == FAULT_DAILY_CAP) {
    fault_ = FAULT_NONE;
    state_ = STATE_MONITOR;
  }
}

float BioHubController::compute_vpd_kpa(float air_c, float rh_pct) {
  if (rh_pct < 0.0f) rh_pct = 0.0f;
  if (rh_pct > 100.0f) rh_pct = 100.0f;
  // Tetens saturation vapor pressure (kPa)
  const float es = 0.61078f * expf((17.27f * air_c) / (air_c + 237.3f));
  const float vpd = es * (1.0f - rh_pct / 100.0f);
  return vpd < 0.0f ? 0.0f : vpd;
}

float BioHubController::compute_aci_index(const float* energies, size_t count) {
  if (!energies || count < 2) return 0.0f;
  float diff_sum = 0.0f;
  float total_sum = 0.0f;
  for (size_t i = 0; i < count; ++i) {
    float e = energies[i] < 0.0f ? 0.0f : energies[i];
    total_sum += e;
    if (i > 0) {
      float prev = energies[i - 1] < 0.0f ? 0.0f : energies[i - 1];
      diff_sum += fabsf(e - prev);
    }
  }
  if (total_sum <= 1e-6f) return 0.0f;
  // Normalized Acoustic Complexity ratio mapped to 0..100
  float score = (diff_sum / total_sum) * 100.0f;
  if (score > 100.0f) score = 100.0f;
  return score;
}

BioHubOutputs BioHubController::step(const BioHubInputs& in) {
  const float dt = in.dt_s > 0.0f ? in.dt_s : 0.0f;
  const float vpd = compute_vpd_kpa(in.air_c, in.rh_pct);

  if (cooldown_remaining_s_ > 0.0f) {
    cooldown_remaining_s_ -= dt;
    if (cooldown_remaining_s_ < 0.0f) cooldown_remaining_s_ = 0.0f;
  }

  // 1. Highest priority: sensor wiring fault lockout (never flood on broken probe)
  if (in.soil_raw_pct < SOIL_RAW_MIN_VALID) {
    state_ = STATE_FAULT;
    fault_ = FAULT_SOIL_SHORT;
    pulse_elapsed_s_ = 0.0f;
    return {state_, fault_, false, vpd, liters_today_};
  }
  if (in.soil_raw_pct > SOIL_RAW_MAX_VALID) {
    state_ = STATE_FAULT;
    fault_ = FAULT_SOIL_OPEN;
    pulse_elapsed_s_ = 0.0f;
    return {state_, fault_, false, vpd, liters_today_};
  }

  // 2. Frost lockout: never run drip lines near freezing
  if (in.air_c <= cfg_.frost_lock_c || in.soil_c <= cfg_.frost_lock_c) {
    state_ = STATE_FAULT;
    fault_ = FAULT_FROST_LOCK;
    pulse_elapsed_s_ = 0.0f;
    return {state_, fault_, false, vpd, liters_today_};
  }

  // 3. Low-battery LiFePO4 protection with hysteresis
  if (in.bat_v < cfg_.low_batt_lock_v) {
    low_batt_latched_ = true;
  } else if (low_batt_latched_ && in.bat_v >= cfg_.low_batt_recover_v) {
    low_batt_latched_ = false;
  }
  if (low_batt_latched_) {
    state_ = STATE_LOW_BATT;
    fault_ = FAULT_LOW_BATT;
    pulse_elapsed_s_ = 0.0f;
    return {state_, fault_, false, vpd, liters_today_};
  }

  // Clear transient faults once healthy
  fault_ = FAULT_NONE;

  // 4. Daily flood-prevention water cap
  if (liters_today_ >= cfg_.max_daily_liters) {
    state_ = STATE_MONITOR;
    fault_ = FAULT_DAILY_CAP;
    pulse_elapsed_s_ = 0.0f;
    return {state_, fault_, false, vpd, liters_today_};
  }

  // 5. Active irrigation pulse handling
  if (state_ == STATE_IRRIGATING) {
    pulse_elapsed_s_ += dt;
    liters_today_ += (cfg_.valve_flow_lpm / 60.0f) * dt;
    if (liters_today_ >= cfg_.max_daily_liters) {
      liters_today_ = cfg_.max_daily_liters;
      state_ = STATE_MONITOR;
      fault_ = FAULT_DAILY_CAP;
      pulse_elapsed_s_ = 0.0f;
      return {state_, fault_, false, vpd, liters_today_};
    }
    if (in.soil_pct >= cfg_.soil_wet_stop_pct || pulse_elapsed_s_ >= cfg_.max_pulse_s) {
      state_ = STATE_COOLDOWN;
      pulse_elapsed_s_ = 0.0f;
      cooldown_remaining_s_ = cfg_.min_cooldown_s;
      return {state_, fault_, false, vpd, liters_today_};
    }
    return {state_, fault_, true, vpd, liters_today_};
  }

  // 6. Mandatory soak cooldown
  if (cooldown_remaining_s_ > 0.0f) {
    state_ = STATE_COOLDOWN;
    return {state_, fault_, false, vpd, liters_today_};
  }

  // 7. Start watering pulse only if root-zone moisture is below dry threshold
  if (in.soil_pct < cfg_.soil_dry_start_pct) {
    state_ = STATE_IRRIGATING;
    pulse_elapsed_s_ = 0.0f;
    return {state_, fault_, true, vpd, liters_today_};
  }

  state_ = STATE_MONITOR;
  return {state_, fault_, false, vpd, liters_today_};
}

const char* BioHubController::state_name(BioHubState s) {
  switch (s) {
    case STATE_MONITOR: return "MONITOR";
    case STATE_IRRIGATING: return "IRRIGATING";
    case STATE_COOLDOWN: return "COOLDOWN";
    case STATE_LOW_BATT: return "LOW_BATT";
    case STATE_FAULT: return "FAULT";
  }
  return "UNKNOWN";
}

const char* BioHubController::fault_name(BioHubFault f) {
  switch (f) {
    case FAULT_NONE: return "NONE";
    case FAULT_SOIL_OPEN: return "SOIL_OPEN";
    case FAULT_SOIL_SHORT: return "SOIL_SHORT";
    case FAULT_FROST_LOCK: return "FROST_LOCK";
    case FAULT_DAILY_CAP: return "DAILY_CAP";
    case FAULT_LOW_BATT: return "LOW_BATT";
  }
  return "UNKNOWN";
}

size_t BioHubController::format_telemetry(char* buf, size_t buf_len, uint32_t ms,
                                          const BioHubInputs& in, const BioHubOutputs& out) {
  if (!buf || buf_len < 32) return 0;
  char payload[220];
  int n = snprintf(payload, sizeof(payload),
                   "PBH,1,%lu,%s,%s,%.1f,%.1f,%.1f,%.1f,%.2f,%.1f,%d,%.1f,%.2f,%.1f",
                   static_cast<unsigned long>(ms), state_name(out.state), fault_name(out.fault),
                   in.soil_pct, in.soil_c, in.air_c, in.rh_pct, out.vpd_kpa, in.bio_idx,
                   out.valve_open ? 1 : 0, out.liters_today, in.bat_v, in.solar_w);
  if (n <= 0) return 0;
  uint8_t x = 0;
  for (int i = 0; i < n && payload[i] != '\0'; ++i) {
    x ^= static_cast<uint8_t>(payload[i]);
  }
  int written = snprintf(buf, buf_len, "$%s*%02X", payload, x);
  return written > 0 ? static_cast<size_t>(written) : 0;
}
