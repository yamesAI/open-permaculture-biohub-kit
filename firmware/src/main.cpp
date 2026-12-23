// SPDX-License-Identifier: MIT
// Arduino entrypoint for ESP32 / Raspberry Pi Pico 2 (excluded during host native tests).
#ifndef UNIT_TEST

#include <Arduino.h>

#include "biohub_core.h"
#include "config.h"

static const BioHubConfig kCfg = {
    SOIL_DRY_START_PCT, SOIL_WET_STOP_PCT, MAX_PULSE_SECONDS, MIN_COOLDOWN_SECONDS,
    MAX_DAILY_LITERS,   VALVE_FLOW_LPM,    FROST_LOCK_C,      LOW_BATT_LOCK_V,
    LOW_BATT_RECOVER_V,
};

static BioHubController g_ctrl(kCfg);
static uint32_t g_last_ms = 0;

void setup() {
  Serial.begin(TELEM_BAUD);
  g_last_ms = millis();
}

void loop() {
  const uint32_t now = millis();
  if (now - g_last_ms < 5000) return;
  const float dt_s = (now - g_last_ms) / 1000.0f;
  g_last_ms = now;

  // Placeholder sensor reads; wire board-specific ADC / BME280 / DS18B20 drivers per docs/WIRING.md
  BioHubInputs in = {42.0f, 42.0f, 19.0f, 24.0f, 55.0f, 13.2f, 8.5f, 62.0f, dt_s};
  BioHubOutputs out = g_ctrl.step(in);

  char line[256];
  if (BioHubController::format_telemetry(line, sizeof(line), now, in, out) > 0) {
    Serial.println(line);
  }
}

#endif
