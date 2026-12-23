# Wiring & Pinout Guide (`docs/WIRING.md`)

> Always read [`SAFETY.md`](../SAFETY.md) first. Keep the 12.8 V LiFePO4 battery **UNPLUGGED** and solar panel covered while wiring. Connect **Battery FIRST**, then **Solar Panel SECOND** on power-up!

![12V Solar Permaculture Irrigation & Sensor Hub — 4-Step Wiring & Safety Guide](images/biohub-step-by-step-guide.jpg)

---

## 1. Power Bus Architecture (12 V Extra-Low-Voltage Solar DC)

```mermaid
flowchart LR
  PV["12 V Solar Panel (10-20 W)"] --> CTRL["10 A Solar Charge Controller (LiFePO4 14.4 V)"]
  BAT["12.8 V LiFePO4 Battery (Internal BMS)"] -->|"RED (+) via 5 A Fuse + Switch"| CTRL
  CTRL -->|"12 V Load Bus"| BUCK["12 V -> 5 V DC-DC Buck (1 A+)"]
  CTRL -->|"12 V Load Bus"| MOSFET["Logic-Level MOSFET Driver + 10 kOhm Pull-Down"]
  BUCK -->|"5 V Regulated"| MCU["ESP32 / Raspberry Pi Pico 2 (3.3 V Logic)"]
  MOSFET -->|"12 V Switched + 1N4007 Flyback Diode"| VALVE["12 V Normally-Closed (NC) Drip Solenoid"]
  MCU -->|"GPIO VALVE_EN"| MOSFET
```

**Critical Wiring Rules:**
- **5 A Inline Fuse:** Place on the **RED (`+`)** battery lead within 15 cm of the battery terminal.
- **Flyback Diode (`1N4007`):** Connect directly across the 12 V solenoid coil wires with the **silver cathode band facing `+12 V`**. Prevents inductive voltage spikes from destroying the MOSFET/ESP32.
- **Gate Pull-Down Resistor (`10 kOhm`):** Between MOSFET Gate and `GND` so the drip valve stays safely **CLOSED** while the microcontroller boots or resets.
- **Bottom-Only Cable Entries:** Drill all waterproof PG7/PG9 glands exclusively on the **bottom face** of the IP65 junction box and form a small U-shaped drip loop on every outdoor wire.

---

## 2. Reference Pinout (ESP32 DevKit & Raspberry Pi Pico 2)

| Signal | ESP32 GPIO | Pico 2 (RP2350) GP | Notes |
|---|---|---|---|
| **Soil Probe 1 (Root Zone)** | `GPIO 34` (ADC1) | `GP26` (ADC0) | 3.3 V analog input (capacitive v1.2/v2.0) |
| **Soil Probe 2 (Mulch/Edge)** | `GPIO 35` (ADC1) | `GP27` (ADC1) | 3.3 V analog input (fault-checked with Probe 1) |
| **Battery Sense Divider** | `GPIO 32` (ADC1) | `GP28` (ADC2) | `47 kOhm / 10 kOhm` divider scales 15 V -> 2.63 V (< 3.3 V) |
| **DS18B20 Soil/Compost Temp** | `GPIO 4` (1-Wire) | `GP15` | Requires `4.7 kOhm` pull-up to `3.3 V` |
| **I2C Bus (BME280 + OLED)** | `SDA=21`, `SCL=22` | `SDA=GP4`, `SCL=GP5` | 3.3 V logic only |
| **Valve MOSFET Output** | `GPIO 25` | `GP16` | Default LOW (`10 kOhm` pull-down to GND) |
| **Optional INMP441 I2S Mic** | `SCK=14, WS=15, SD=33` | `PIO I2S` | On-device 2–8 kHz ACI bio-index only (no voice saved) |
| **Optional LoRa / SD SPI** | `MOSI=23, MISO=19, SCK=18` | `GP19/16/18` | Separate `CS` pins (`LoRa CS=5`, `SD CS=13`); **attach antenna first!** |
