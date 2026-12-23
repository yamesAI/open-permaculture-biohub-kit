// SPDX-License-Identifier: MIT
// Portable C++11 core controller for Open Permaculture & Biodiversity Hub.
#pragma once

#include <stddef.h>
#include <stdint.h>

enum BioHubState {
  STATE_MONITOR = 0,
  STATE_IRRIGATING = 1,
  STATE_COOLDOWN = 2,
  STATE_LOW_BATT = 3,
  STATE_FAULT = 4
};

enum BioHubFault {
  FAULT_NONE = 0,
  FAULT_SOIL_OPEN = 1,
  FAULT_SOIL_SHORT = 2,
  FAULT_FROST_LOCK = 3,
  FAULT_DAILY_CAP = 4,
  FAULT_LOW_BATT = 5
};

struct BioHubConfig {
  float soil_dry_start_pct;
  float soil_wet_stop_pct;
  float max_pulse_s;
  float min_cooldown_s;
  float max_daily_liters;
  float valve_flow_lpm;
  float frost_lock_c;
  float low_batt_lock_v;
  float low_batt_recover_v;
};

struct BioHubInputs {
  float soil_pct;      // Calibrated moisture 0..100
  float soil_raw_pct;  // Unclamped raw reading % for open/short detection
  float soil_c;        // Root-zone / compost temperature (C)
  float air_c;         // Shaded air temperature (C)
  float rh_pct;        // Relative humidity (0..100%)
  float bat_v;         // 12.8 V LiFePO4 pack voltage
  float solar_w;       // Solar panel input watts
  float bio_idx;       // 0..100 on-device 2-8 kHz Acoustic Complexity Index
  float dt_s;          // Elapsed seconds since last step
};

struct BioHubOutputs {
  BioHubState state;
  BioHubFault fault;
  bool valve_open;
  float vpd_kpa;
  float liters_today;
};

class BioHubController {
 public:
  explicit BioHubController(const BioHubConfig& cfg);

  BioHubOutputs step(const BioHubInputs& in);
  void reset_daily_budget();

  static float compute_vpd_kpa(float air_c, float rh_pct);
  static float compute_aci_index(const float* energies, size_t count);
  static const char* state_name(BioHubState s);
  static const char* fault_name(BioHubFault f);
  static size_t format_telemetry(char* buf, size_t buf_len, uint32_t ms,
                                 const BioHubInputs& in, const BioHubOutputs& out);

 private:
  BioHubConfig cfg_;
  BioHubState state_;
  BioHubFault fault_;
  float pulse_elapsed_s_;
  float cooldown_remaining_s_;
  float liters_today_;
  bool low_batt_latched_;
};
