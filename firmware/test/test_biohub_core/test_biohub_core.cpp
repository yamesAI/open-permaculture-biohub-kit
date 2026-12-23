// SPDX-License-Identifier: MIT
// Native Unity unit tests for Open Permaculture & Biodiversity Hub safety & irrigation logic.

#include <string.h>
#include <unity.h>

#include "biohub_core.h"
#include "config.h"

static BioHubConfig make_cfg() {
  BioHubConfig c;
  c.soil_dry_start_pct = SOIL_DRY_START_PCT;
  c.soil_wet_stop_pct = SOIL_WET_STOP_PCT;
  c.max_pulse_s = MAX_PULSE_SECONDS;
  c.min_cooldown_s = MIN_COOLDOWN_SECONDS;
  c.max_daily_liters = MAX_DAILY_LITERS;
  c.valve_flow_lpm = VALVE_FLOW_LPM;
  c.frost_lock_c = FROST_LOCK_C;
  c.low_batt_lock_v = LOW_BATT_LOCK_V;
  c.low_batt_recover_v = LOW_BATT_RECOVER_V;
  return c;
}

static BioHubInputs make_ok_inputs(float soil_pct, float dt_s) {
  BioHubInputs in;
  in.soil_pct = soil_pct;
  in.soil_raw_pct = soil_pct;
  in.soil_c = 19.0f;
  in.air_c = 25.0f;
  in.rh_pct = 50.0f;
  in.bat_v = 13.2f;
  in.solar_w = 10.0f;
  in.bio_idx = 65.0f;
  in.dt_s = dt_s;
  return in;
}

void test_irrigates_when_dry_and_stops_when_wet() {
  BioHubController ctrl(make_cfg());
  BioHubOutputs o1 = ctrl.step(make_ok_inputs(45.0f, 10.0f));
  TEST_ASSERT_FALSE(o1.valve_open);
  TEST_ASSERT_EQUAL(STATE_MONITOR, o1.state);

  BioHubOutputs o2 = ctrl.step(make_ok_inputs(28.0f, 10.0f));
  TEST_ASSERT_TRUE(o2.valve_open);
  TEST_ASSERT_EQUAL(STATE_IRRIGATING, o2.state);

  BioHubOutputs o3 = ctrl.step(make_ok_inputs(54.0f, 60.0f));
  TEST_ASSERT_FALSE(o3.valve_open);
  TEST_ASSERT_EQUAL(STATE_COOLDOWN, o3.state);
  TEST_ASSERT_FLOAT_WITHIN(0.05f, 2.0f, o3.liters_today);
}

void test_max_pulse_triggers_mandatory_soak_cooldown() {
  BioHubController ctrl(make_cfg());
  ctrl.step(make_ok_inputs(25.0f, 1.0f));  // start
  BioHubOutputs o = ctrl.step(make_ok_inputs(30.0f, MAX_PULSE_SECONDS + 1.0f));
  TEST_ASSERT_FALSE(o.valve_open);
  TEST_ASSERT_EQUAL(STATE_COOLDOWN, o.state);

  // Even if still dry, valve stays closed during soak cooldown
  BioHubOutputs during_soak = ctrl.step(make_ok_inputs(25.0f, 600.0f));
  TEST_ASSERT_FALSE(during_soak.valve_open);
  TEST_ASSERT_EQUAL(STATE_COOLDOWN, during_soak.state);
}

void test_sensor_open_or_short_locks_valve_closed() {
  BioHubController ctrl(make_cfg());
  ctrl.step(make_ok_inputs(25.0f, 1.0f));  // irrigating

  BioHubInputs open_probe = make_ok_inputs(25.0f, 5.0f);
  open_probe.soil_raw_pct = 99.5f;
  BioHubOutputs o1 = ctrl.step(open_probe);
  TEST_ASSERT_FALSE(o1.valve_open);
  TEST_ASSERT_EQUAL(FAULT_SOIL_OPEN, o1.fault);

  BioHubInputs short_probe = make_ok_inputs(25.0f, 5.0f);
  short_probe.soil_raw_pct = 1.0f;
  BioHubOutputs o2 = ctrl.step(short_probe);
  TEST_ASSERT_FALSE(o2.valve_open);
  TEST_ASSERT_EQUAL(FAULT_SOIL_SHORT, o2.fault);
}

void test_frost_lockout_prevents_icing() {
  BioHubController ctrl(make_cfg());
  BioHubInputs cold = make_ok_inputs(20.0f, 10.0f);
  cold.air_c = 1.5f;
  BioHubOutputs o = ctrl.step(cold);
  TEST_ASSERT_FALSE(o.valve_open);
  TEST_ASSERT_EQUAL(FAULT_FROST_LOCK, o.fault);
}

void test_low_battery_hysteresis_protects_lifepo4() {
  BioHubController ctrl(make_cfg());
  BioHubInputs low = make_ok_inputs(20.0f, 10.0f);
  low.bat_v = 11.6f;
  BioHubOutputs o1 = ctrl.step(low);
  TEST_ASSERT_FALSE(o1.valve_open);
  TEST_ASSERT_EQUAL(STATE_LOW_BATT, o1.state);

  // 12.1 V is below recover voltage (12.4 V), must stay latched
  low.bat_v = 12.1f;
  BioHubOutputs o2 = ctrl.step(low);
  TEST_ASSERT_FALSE(o2.valve_open);
  TEST_ASSERT_EQUAL(STATE_LOW_BATT, o2.state);

  // Recovers at >= 12.4 V
  low.bat_v = 12.6f;
  BioHubOutputs o3 = ctrl.step(low);
  TEST_ASSERT_TRUE(o3.valve_open);
}

void test_daily_budget_prevents_flooding() {
  BioHubConfig cfg = make_cfg();
  cfg.max_daily_liters = 10.0f;
  BioHubController ctrl(cfg);
  ctrl.step(make_ok_inputs(20.0f, 1.0f));  // start
  BioHubOutputs o = ctrl.step(make_ok_inputs(25.0f, 360.0f));  // 6 min * 2 L/min = 12 L -> capped at 10 L
  TEST_ASSERT_FALSE(o.valve_open);
  TEST_ASSERT_EQUAL(FAULT_DAILY_CAP, o.fault);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 10.0f, o.liters_today);

  ctrl.reset_daily_budget();
  BioHubOutputs next_day = ctrl.step(make_ok_inputs(20.0f, 1.0f));
  TEST_ASSERT_TRUE(next_day.valve_open);
}

void test_vpd_aci_and_telemetry_checksum() {
  float vpd = BioHubController::compute_vpd_kpa(25.0f, 50.0f);
  TEST_ASSERT_FLOAT_WITHIN(0.08f, 1.58f, vpd);

  const float bird_chorus[4] = {0.2f, 0.9f, 0.1f, 0.85f};
  const float flat_noise[4] = {0.5f, 0.5f, 0.5f, 0.5f};
  TEST_ASSERT_TRUE(BioHubController::compute_aci_index(bird_chorus, 4) > 50.0f);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 0.0f, BioHubController::compute_aci_index(flat_noise, 4));

  BioHubInputs in = make_ok_inputs(41.5f, 1.0f);
  BioHubOutputs out = {STATE_MONITOR, FAULT_NONE, false, vpd, 12.5f};
  char buf[256];
  size_t len = BioHubController::format_telemetry(buf, sizeof(buf), 12000, in, out);
  TEST_ASSERT_TRUE(len > 20);
  TEST_ASSERT_EQUAL('$', buf[0]);
  TEST_ASSERT_NOT_NULL(strstr(buf, "$PBH,1,12000,MONITOR,NONE,"));
  TEST_ASSERT_NOT_NULL(strchr(buf, '*'));
}

int main() {
  UNITY_BEGIN();
  RUN_TEST(test_irrigates_when_dry_and_stops_when_wet);
  RUN_TEST(test_max_pulse_triggers_mandatory_soak_cooldown);
  RUN_TEST(test_sensor_open_or_short_locks_valve_closed);
  RUN_TEST(test_frost_lockout_prevents_icing);
  RUN_TEST(test_low_battery_hysteresis_protects_lifepo4);
  RUN_TEST(test_daily_budget_prevents_flooding);
  RUN_TEST(test_vpd_aci_and_telemetry_checksum);
  return UNITY_END();
}
