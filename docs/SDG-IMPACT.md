# UN Sustainable Development Goals Impact (`docs/SDG-IMPACT.md`)

> **Honesty & Verification Rule:** All ecological, water-saving, and carbon indicators computed by this kit are **`modeled_estimate`** (`verified: false`) meant for transparent farm learning, grant reporting, and local stewardship. They are **not** certified water, carbon, or biodiversity offset credits.

---

## 1. SDG Sub-Target Mapping

| UN SDG | Sub-Target | How `open-permaculture-biohub-kit` Contributes | Measurable Open Telemetry Signal |
|---|---|---|---|
| **SDG 6** (Clean Water) | **6.4** Water-use efficiency | Replaces blind timer irrigation with root-zone capacitive sensing + mandatory soak cooldowns + fail-safe NC shutoff | `water_saved_l`, `water_saved_pct` vs. timer baseline (`$PBH,1`) |
| **SDG 15** (Life on Land) | **15.1 / 15.5** Protect terrestrial habitats & halt biodiversity loss | Tracks dawn/dusk 2–8 kHz bird & pollinator **Acoustic Complexity Index (ACI)** over seasons to verify hedgerow/native-flower restoration | `mean_bio_acoustic_index` (0–100, privacy-safe on-device) |
| **SDG 2** (Zero Hunger) | **2.4** Resilient, sustainable food production | Prevents drought stress, overwatering root rot, and frost surprise using live soil moisture, VPD, and soil/compost temperature | `mean_soil_moisture_pct`, `mean_vpd_kpa`, frost alerts |
| **SDG 13** (Climate Action) | **13.1** Climate resilience & adaptation | 100% solar off-grid operation with LiFePO4 storage; supports regenerative mulching & compost thermophilic monitoring | `solar_energy_wh`, soil temperature stability under mulch |

---

## 2. Do No Significant Harm (DNSH) & Circularity Audit

1. **Battery Chemistry:** Specifies **LiFePO4** (iron-phosphate, zero cobalt, 2,000+ cycles, high thermal stability) rather than short-lived lead-acid or cobalt-heavy cells. End-of-life batteries must be returned to authorized recyclers (`BOM.csv` item 7).
2. **Zero Metal Leaching in Soil:** Prohibits bare copper/zinc resistive soil forks (which electrolyze and leach metal ions into edible garden soil within weeks) and mandates **sealed capacitive probes** (`BOM.csv` item 2).
3. **Zero Proprietary E-Waste:** Uses socketed ESP32 or Raspberry Pi Pico 2 boards, screw terminals, standard 12 V solenoids, and 3D-printable/plant-saucer radiation shields so every component can be swapped in < 5 minutes.
4. **Community Privacy:** Acoustic biodiversity scoring runs strictly on-device in numeric spectral form—no human speech is recorded or transmitted.

---

## 3. Affordability Reality Check

Commercial solar LoRaWAN soil + weather + smart valve stations typically cost **\$450–\$1,500+ USD** plus recurring cloud fees. The `category=core` build in [`BOM.csv`](../BOM.csv) targets roughly **\$65–\$135 USD** in locally sourced commodity parts (`UNVERIFIED` reference estimate; local solar/battery pricing varies by country) with **\$0/month** subscription cost.
