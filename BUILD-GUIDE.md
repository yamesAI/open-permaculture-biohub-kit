# Technical Build, Calibration & Commissioning Guide (`BUILD-GUIDE.md`)

> New to electronics? Read [`START-HERE.md`](START-HERE.md) and [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md) first. Always read [`SAFETY.md`](SAFETY.md) before connecting power.

---

## 1. Architecture Overview

The **Open Permaculture & Biodiversity Hub** separates safety-critical irrigation control from optional wireless logging:

- **Power Bus (12.8 V LiFePO4):** 10–20 W 12 V solar panel -> 10 A LiFePO4 charge controller -> 12.8 V 6–12 Ah sealed LiFePO4 pack (with 5 A inline fuse on `+`).
- **Logic Rail (5 V -> 3.3 V):** Dedicated 12 V-to-5 V DC-DC buck converter powers the ESP32 (or Raspberry Pi Pico 2).
- **Soil & Microclimate Sensing:**
  - `2×` Capacitive soil moisture probes (`ADC` channels `SOIL_1`, `SOIL_2`) averaged with fault detection (short/open guard).
  - `BME280` or `SHT31` over I2C (`0x76` / `0x44`) inside a white vented Stevenson radiation shield -> computes **Vapor Pressure Deficit (VPD, kPa)** and frost alert.
  - `DS18B20` waterproof 1-Wire probe (`4.7 kOhm` pull-up) for root-zone or compost pile temperature.
- **Fail-Safe Irrigation Output:** Logic-level N-channel MOSFET switches the 12 V **Normally-Closed (NC)** solenoid valve (`10 kOhm` gate pull-down resistor + `1N4007` flyback diode across coil).
- **Optional Biodiversity & Off-Grid Comms:**
  - `INMP441` I2S MEMS microphone -> computes periodic 2–8 kHz Acoustic Complexity Index (`bio_idx` 0–100) on-device without storing raw audio.
  - `SX1262` / `RFM95` LoRa transceiver (region-matched: `EU868` / `US915` / `AU915`) + SPI microSD logger.

---

## 2. Soil Moisture Two-Point Calibration

Capacitive probes vary slightly by manufacturer and soil texture (sand vs. clay vs. compost). Always run a 2-minute calibration before enabling automatic irrigation:

1. Seal the top exposed SMD components of each capacitive probe with neutral-cure silicone or conformal coating (do NOT coat the lower sensing electrodes).
2. Read the raw ADC count in **dry air** (`SOIL_RAW_DRY`, typically ~2850–3100 on 12-bit ESP32 ADC).
3. Submerge the probe up to its white depth line in **clean water** and record `SOIL_RAW_WET` (typically ~1150–1350).
4. Enter both values in `firmware/src/config.h` along with your crop's irrigation thresholds:
   - `SOIL_DRY_START_PCT`: default `32%` (start watering pulse below this root-zone moisture)
   - `SOIL_WET_STOP_PCT`: default `52%` (stop watering pulse once moisture recovers, or when `MAX_PULSE_MIN` expires)
   - `MAX_PULSE_MIN`: default `15 min` (maximum single continuous pulse before mandatory soak)
   - `MIN_COOLDOWN_MIN`: default `90 min` (allows water to percolate down to the root sensor before re-measuring)
   - `MAX_DAILY_LITERS`: default `60 L` (hard daily flood-prevention cap)

---

## 3. Compiling & Flashing Firmware (Developers)

```bash
cd firmware

# Run portable unit tests on host PC (no microcontroller required)
pio test -e native

# Build and flash ESP32 DevKit
pio run -e esp32dev -t upload

# Or build Raspberry Pi Pico 2 (.uf2 output in .pio/build/pico2/firmware.uf2)
pio run -e pico2
```

*(For non-coders: once pre-compiled `.bin` / `.uf2` binaries are tagged on GitHub Releases, use ESP Web Tools or Pico 2 drag-and-drop as shown in [`START-HERE.md`](START-HERE.md).)*

---

## 4. Field Placement & Commissioning Checklist

- [ ] **5 A Fuse Check:** Inline fuse installed on RED (`+`) battery lead within 15 cm of battery terminal.
- [ ] **Polarity & Tug Test:** Verified `+`/`−` with multimeter before closing main switch; battery connected to solar controller BEFORE solar panel.
- [ ] **Radiation Shield:** Air sensor mounted 1.2–1.5 m above ground in white vented shade shield away from dark metal walls.
- [ ] **Soil Probe Depth:** Probe 1 placed in active root zone (10–15 cm deep) near a drip emitter; Probe 2 placed at edge of root zone or beneath mulch.
- [ ] **Flyback Diode & Fail-Safe Valve Test:** Trigger a 30-second test pulse, then switch main power OFF—verify water stops flowing immediately (`NC` valve behavior).
- [ ] **Sensor Fault Lockout Test:** Unplug one soil probe and verify firmware enters `FAULT_SENSOR` and refuses to open the valve.
- [ ] **LoRa Antenna Check (if fitted):** Antenna firmly screwed onto SMA connector BEFORE applying power; confirm regional frequency band matches local law.
