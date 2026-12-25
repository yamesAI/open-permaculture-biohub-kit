# Open Solar Permaculture & Biodiversity Hub Simulator (`sim/`)

**Live Portal:** https://open-permaculture-biohub-kit.yamesai.workers.dev/  
**Unified 5-Kit Hub & 1-Click Firmware Flasher:** https://open-alternative-energy.yamesai.workers.dev/

Interactive 7-day regenerative garden, drip-irrigation, and bio-acoustics simulator for **Kit 03 (`yamesAI/open-permaculture-biohub-kit`)**—the safest 12 V extra-low-voltage first build in the OpenSourceAlternativeEnergy ecosystem.

![5-Piece Permaculture BioHub Overview](public/images/biohub-5-pieces-overview.jpg)

---

## Features

- **Interactive Live Garden & BioHub SVG Cutaway** — Visualizes 12 V solar panel charging, LiFePO4 battery level, root-zone soil wetness vs. mulch depth, animated drip-valve pulses, and 2–8 kHz bird/pollinator acoustic activity rings.
- **7-Day Soil, Water & Battery Charts (`src/ui/`)** — Tracks volumetric soil moisture (`%`), evaporative demand (VPD), fail-safe `NC` drip irrigation pulses, 12 V LiFePO4 state-of-charge, and privacy-safe acoustic biodiversity score (zero voice recording).
- **Agro-Ecology Physics Engine (`src/sim/`)** — Models mulch evaporation reduction (`~45%`), rain-pause irrigation savings (`40–60%` vs. blind timers), frost valve lockouts (`< 2 °C`), daily max-water caps, and modeled UN SDG 2 / 6 / 13 / 15 metrics (`verified: false`).
- **Illustrated Beginner Posters & Printable Shopkeeper Cards** — Color-coded 5-piece cutaway, 4-step silicone/drip-loop/diode safety sheet, and phone photo safety prompt.

---

## Quick Start (Local Development)

```bash
cd sim
npm ci
npm run dev      # http://localhost:5173
```

## Verification & Build

```bash
npm test         # Run Node unit tests for 7-day soil, battery & lockout physics
npm run build    # TypeScript strict check + Vite production bundle (dist/)
```

## Deploying to Cloudflare Workers

Configured via [`wrangler.jsonc`](wrangler.jsonc) serving `./dist`:

```bash
npx wrangler deploy
```

> **Safety Notice:** Educational simulation only (`UNVERIFIED`). Always install a 5 A blade fuse on the red `+` battery wire, wire the 1N4007 flyback diode silver stripe toward `+12 V`, and connect Battery First → Solar Second. See [`../SAFETY.md`](../SAFETY.md).
