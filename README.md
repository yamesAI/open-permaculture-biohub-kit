# Open Solar LoRaWAN Permaculture & Biodiversity Hub (`open-permaculture-biohub-kit`)

> **Free, MIT-licensed open-source plans** for building an off-grid, solar-powered **soil moisture, smart drip irrigation, microclimate, and acoustic pollinator/bird biodiversity hub** using generic parts available in any country.
> **No physical kit is sold here.** Plans are uncertified open-source designs—read [`SAFETY.md`](SAFETY.md) before building.

### 👋 Complete Beginner? Start Here!
Never wired a sensor or programmed a board before? Skip the engineering jargon and open:
- **[`START-HERE.md`](START-HERE.md)** — Zero-experience weekend walkthrough with 10-minute first win, safety checkpoints, and phone photo check prompt.
- **[`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md)** — Local *"Show This to the Shopkeeper"* sourcing cards grouped by real neighborhood stores (garden center, solar shop, hardware store, electronics shop).
- **Interactive Browser Simulator & Printable Shopkeeper Cards:** `https://open-permaculture-biohub-kit.yamesai.workers.dev/`

![Open-Source Solar Permaculture Garden & Biodiversity Monitoring Hub — Cutaway Overview](docs/images/biohub-5-pieces-overview.jpg)

---

## Why This Kit Exists (Permaculture + Biodiversity + UN SDGs)

Small regenerative farms, food forests, agroforestry cooperatives, and community gardens face three overlapping challenges:
1. **Wasted water & crop stress:** Timer-only irrigation wastes 30–60% of water during rain or cool overcast days while failing to water during heatwaves.
2. **Closed, subscription-locked farm sensors:** Commercial LoRaWAN soil/weather stations cost \$400–\$1,500+ with proprietary clouds and glued batteries.
3. **Invisible biodiversity recovery:** Farmers restoring hedgerows, native flowers, and mulch rarely have an affordable, privacy-safe way to track pollinator/bird acoustic return over seasons.

This kit runs on safe **12 V extra-low-voltage solar DC** (using a safe sealed **LiFePO4** battery), irrigates **only when root-zone soil moisture actually drops below threshold** (with fail-safe normally-closed water shutoff and daily max-runtime flood guard), optionally measures **privacy-safe 2–8 kHz bird/pollinator Acoustic Complexity Index (ACI)** on-device, and logs open **UN SDG 2, 6, 13 & 15** telemetry locally to microSD or over long-range **LoRaWAN**.

---

## Reference Specifications (v1)

| Subsystem | Core Specification | Why It Is Beginner-Friendly & Repairable |
|---|---|---|
| **Brain Board** | ESP32 DevKit or Raspberry Pi Pico 2 (RP2350), 3.3 V | Same \$5–\$7 MCU family as `open-ebike-kit` & `open-solar-coldroom-kit` |
| **Solar & Battery** | 10–20 W 12 V panel + 12.8 V 6–12 Ah sealed LiFePO4 + 10 A LiFePO4 controller + 5 A fuse | Extra-low-voltage 12 V DC (no mains AC hazard); 2,000+ cycle LiFePO4 |
| **Soil & Microclimate** | 2× Capacitive soil moisture probes + BME280/SHT31 (VPD) + DS18B20 soil/compost probe | Corrosion-resistant capacitive probes (never bare rusting forks) |
| **Smart Drip Valve** | 12 V Normally-Closed (NC) solenoid (gravity-fed or pressurized) + MOSFET + flyback diode | Fail-safe CLOSED on power loss, sensor fault, or max daily runtime cap |
| **Biodiversity (Optional)** | INMP441 I2S MEMS mic (on-device 2–8 kHz ACI bio-index) | Computes biodiversity index locally; never stores or uploads human speech |
| **Telemetry & Comms** | Local OLED + microSD CSV (`$PBH,1`) + optional LoRa (868/915/433 MHz) | 100% offline-capable; open `sdg-impact-v1` JSON summary (`verified: false`) |

---

## Repository Map

- [`START-HERE.md`](START-HERE.md) — Plain-English beginner walkthrough (zero engineering assumed)
- [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md) — Store-grouped *"Show This to the Shopkeeper"* sourcing cards
- [`BOM.csv`](BOM.csv) — 16-item country-adaptable Bill of Materials with circularity columns (`repairability_note`, `salvage_source`, `eol_disposal`)
- [`SAFETY.md`](SAFETY.md) — Electrical, battery, water-flooding, privacy, and radio-band safety rules
- [`BUILD-GUIDE.md`](BUILD-GUIDE.md) — Technical build, calibration, LoRa region setup, and commissioning guide
- [`docs/WIRING.md`](docs/WIRING.md) — Pinout and power/flyback-diode wiring architecture
- [`docs/TELEMETRY.md`](docs/TELEMETRY.md) — `$PBH,1` serial/LoRa frame format and `sdg-impact-v1` JSON schema
- [`docs/SDG-IMPACT.md`](docs/SDG-IMPACT.md) — UN SDG 2, 6, 13 & 15 methodology, assumptions, and honest verification caveats
- [`docs/COOP-WORKSHOP.md`](docs/COOP-WORKSHOP.md) — Guide for running a 1-day community permaculture build workshop
- [`firmware/`](firmware/) — Portable C++11 control/fail-safe logic (`biohub_core`) + PlatformIO native Unity unit tests
- [`dashboard/`](dashboard/) — Python `$PBH,1` log parser & `BioHubSession.sdg_summary()` (`pytest` tested)
- [`cad/`](cad/) — Parametric OpenSCAD radiation shield, probe seal cap, and solar/enclosure bracket
- [`sim/`](sim/) — Zero-dependency browser 7-day soil-water-solar-biodiversity simulator + printable Shopkeeper Cards

---

## Quick Verification (Developers)

```bash
# 1. Run firmware safety & irrigation logic unit tests (no hardware required)
cd firmware && pio test -e native

# 2. Run Python telemetry & SDG impact calculator tests
cd dashboard && pytest

# 3. Run browser simulator physics tests & production build
cd sim && npm install && npm test && npm run build
```

## License

MIT License — see [`LICENSE`](LICENSE). Part of the **OpenSourceAlternativeEnergy** kit family alongside [`open-ebike-kit`](https://github.com/yamesAI/open-ebike-kit) and [`open-solar-coldroom-kit`](https://github.com/yamesAI/open-solar-coldroom-kit).
