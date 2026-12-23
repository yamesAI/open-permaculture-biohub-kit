# Where to Buy Parts & "Show This to the Shopkeeper" Guide

> Built from [`BOM.csv`](BOM.csv). **Start with items marked `CORE` first**—skip `OPTIONAL` microphone and LoRa radio parts until your soil sensor, mini screen, and water valve work!

![Open-Source Solar Permaculture Garden & Biodiversity Hub — Cutaway Overview](docs/images/biohub-5-pieces-overview.jpg)

## Skill Legend
- 🟢 **Anyone Can Do This:** Basic household tools, safe 5 V/12 V plug-in wiring.
- 🟡 **DIY with Care or Local Shop Help:** Ask a local garden/irrigation or solar shop clerk to confirm fittings or battery settings.
- 🔴 **Never Improvise:** Never wire household wall power (120 V / 230 V AC) or build a raw lithium pack from loose cells!

---

## 🏪 Local Garden Center / Hardware & Plumbing Shop

### [CORE] 12 V Normally-Closed (NC) Drip Solenoid Valve + MOSFET Switch + 1N4007 Diode (Qty: 1)
- **Skill level:** 🟡 DIY with Care or Local Garden Shop Help
- **Show/say to the shopkeeper:** *"Hi, I need **1× 12 V DC Normally-Closed (NC) garden drip solenoid valve** (1/2" or 3/4" to fit my hose). If I am using a rain barrel, please make sure it is a **zero-pressure gravity-fed** valve! I also need a simple manual shut-off ball valve."*
- **Watch out (Anti-Mistake Guard):** DO NOT buy a standard 24 V AC lawn sprinkler valve or a pressurized-only valve for a low-pressure rain barrel—it won't open! Always fit a `$0.10` `1N4007` flyback diode across the 12 V valve coil.
- **Free / low-cost reuse option:** Salvage a 12 V DC NC valve from a retired irrigation manifold (verify coil says `12V DC`, not `24V AC`).

### [CORE] Weatherproof Outdoor Junction Box & Cable Glands (Qty: 1)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **1× outdoor IP65 weatherproof plastic electrical box (~20×15×10 cm)**, 4× waterproof PG7/PG9 cable glands, 2 m of 18 AWG red/black copper wire, silicone caulk, and electrical tape."*
- **Watch out (Anti-Mistake Guard):** Drill cable holes ONLY on the **bottom edge** of the box so rain can never drip inside!
- **Free / low-cost reuse option:** Repurpose an old CCTV, telecom, or outdoor junction box.

---

## 🏪 Local Solar / Camping / Farm Supply Shop

### [CORE] 10 W–20 W 12 V Solar Panel + 10 A LiFePO4 Solar Charge Controller (Qty: 1 each)
- **Skill level:** 🟡 DIY with Care or Local Solar Shop Help
- **Show/say to the shopkeeper:** *"Hi, I need **1× small 10 W–20 W 12 V off-grid solar panel** (electric-fence or camper size) plus **1× 10 A 12 V solar charge controller with a LiFePO4 (`14.4 V`) battery mode**."*
- **Watch out (Anti-Mistake Guard):** Always connect **Battery FIRST**, then **Solar Panel SECOND** so you don't damage the charge controller!
- **Free / low-cost reuse option:** Surplus electric-fence or solar street-light 12 V panels (test open-circuit voltage ~20 V in sunlight).

### [CORE] Sealed 12.8 V LiFePO4 Battery Pack (6–12 Ah) with Built-In Safety Board (Qty: 1)
- **Skill level:** 🟡 Sealed Pack ONLY — Never DIY Raw Cells
- **Show/say to the shopkeeper:** *"Hi, I need **1× sealed 12.8 V (6 Ah to 12 Ah) LiFePO4 solar/alarm battery pack with a built-in BMS safety board**."*
- **Watch out (Anti-Mistake Guard):** NEVER build a raw battery from loose lithium cells, and NEVER charge LiFePO4 below `0 °C` (32 °F) without low-temperature cutoff!
- **Free / low-cost reuse option:** Certified second-life telecom or solar-light LiFePO4 packs.

### [CORE] 5 A Inline DC Fuse Holder + Switch + 12 V-to-5 V Buck Converter (Qty: 1 set)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **1× 5 A automotive inline blade fuse holder (+ 2 spare 5 A fuses)**, **1× 12 V DC toggle switch**, and **1× 12 V-to-5 V (1 A+) DC-DC step-down converter**."*
- **Watch out (Anti-Mistake Guard):** Put the 5 A fuse on the **RED (+)** wire within 15 cm of the battery! (Note: a 32 V automotive blade fuse is safe for this 12 V kit—unlike 48 V e-bikes.)
- **Free / low-cost reuse option:** Repurpose a 12 V car dashcam hardwire 5 V buck adapter.

---

## 🏪 Local Electronics / Robotics / Maker Shop

### [CORE] ESP32 DevKit (or Raspberry Pi Pico 2) + 1.3" I2C OLED Screen (Qty: 1 each)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **1× ESP32 DevKit with USB port and pins already soldered** (OR **1× Raspberry Pi Pico 2** for easiest USB drag-and-drop), plus **1× 1.3" SH1106 (or 0.96" SSD1306) 4-wire I2C OLED screen**."*
- **Watch out (Anti-Mistake Guard):** DO NOT buy a bare microchip without a USB port or soldered pins unless you own a soldering iron.
- **Free / low-cost reuse option:** Reuse from any school robotics or IoT project (same \$5–\$7 brain used across all our kits!).

### [CORE] 2× Capacitive Soil Moisture Probes + BME280/SHT31 Air Sensor + DS18B20 Waterproof Temp Probe
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **2× corrosion-resistant capacitive soil moisture sensors (v1.2 or v2.0, 3.3 V)**, **1× BME280 or SHT31 3.3 V air temp/humidity sensor**, and **1× waterproof stainless DS18B20 temperature probe (2 m cable) + 4.7 kΩ resistor**."*
- **Watch out (Anti-Mistake Guard):** DO NOT buy shiny bare-metal 2-prong resistive soil forks! They rust in 2 weeks and leach copper/zinc into your vegetable bed. Always seal the top electronics edge of capacitive probes with silicone!
- **Free / low-cost reuse option:** Salvage waterproof DS18B20 probes from old aquarium thermostats.

---

## 🏪 Local 3D Print Shop — OR Zero-3D-Printer Plant-Saucer Hack!

### [CORE] White Solar Radiation Shade Shield for Air Sensor (Qty: 1)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, please print `cad/radiation_shield.scad` in **white outdoor PETG or ASA plastic** (NOT PLA)."*
- **Watch out (Anti-Mistake Guard):** DO NOT use dark plastic or PLA (melts in hot sun and ruins temperature readings).
- **Zero-3D-Printer Hack:** Stack **5 cheap white plastic flower-pot saucers** from any garden store with 1 cm spacers on 3 long bolts—works identically!

---

## 🏪 Optional Add-Ons (Skip Until Your Basic Garden Hub Works!)

### [OPTIONAL-BIO] INMP441 I2S MEMS Microphone (Bird & Pollinator Biodiversity Index)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **1× INMP441 3.3 V I2S digital MEMS microphone breakout**."*
- **Watch out (Anti-Mistake Guard):** Cover the tiny mic port with a breathable waterproof membrane (like thin Tyvek) so rain doesn't block sound. Our firmware scores 2–8 kHz wildlife activity on-device and never saves voice audio!

### [OPTIONAL-COMMS] LoRa Radio Module (SX1262 / RFM95) + SPI MicroSD Logger
- **Skill level:** 🟡 Check Local Legal Radio Band First!
- **Show/say to the shopkeeper:** *"Hi, I need **1× SX1262 or RFM95 LoRa transceiver + matched antenna for my country's legal ISM frequency** (868 MHz in Europe/Africa, 915 MHz in Americas/Australia) plus a 3.3 V SPI microSD card module."*
- **Watch out (Anti-Mistake Guard):** **NEVER power on a LoRa transmitter without its antenna firmly screwed in**—it can permanently burn out the radio chip!
