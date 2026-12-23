// SPDX-License-Identifier: MIT
// User-configurable thresholds for Open Permaculture & Biodiversity Hub
#pragma once

#define TELEM_BAUD 115200
#define SOIL_DRY_START_PCT 32.0f
#define SOIL_WET_STOP_PCT 52.0f
#define MAX_PULSE_SECONDS 900.0f      // 15 minutes max single watering pulse
#define MIN_COOLDOWN_SECONDS 5400.0f  // 90 minutes soak before next pulse
#define MAX_DAILY_LITERS 60.0f        // Hard flood-prevention daily budget
#define VALVE_FLOW_LPM 2.0f           // Drip manifold flow rate (L/min)
#define FROST_LOCK_C 2.0f             // Do not irrigate near freezing
#define LOW_BATT_LOCK_V 11.8f         // Protect 12.8 V LiFePO4 pack
#define LOW_BATT_RECOVER_V 12.4f      // Hysteresis recovery voltage
#define SOIL_RAW_MIN_VALID 5.0f       // Below 5% raw => shorted probe fault
#define SOIL_RAW_MAX_VALID 98.0f      // Above 98% raw => unplugged probe fault
