// SPDX-License-Identifier: MIT
// Interactive Beginner Walkthrough, Live Mulch/Water Tip, Printable Shopkeeper Cards,
// and 30-Second Phone Photo Safety Prompt for Open Permaculture & Biodiversity Hub.

import type { BioHubSimParams, BioHubSimResult } from '../sim/biohubModel.ts';

export type SkillTier = 'all' | 'easy' | 'shop' | 'optional';

interface ShopCard {
  id: string;
  tier: Exclude<SkillTier, 'all'>;
  store: string;
  title: string;
  qty: string;
  skillLabel: string;
  clerkScript: string;
  watchOut: string;
  reuseTip: string;
}

export const BIOHUB_SHOP_CARDS: ShopCard[] = [
  {
    id: 'brain-screen',
    tier: 'easy',
    store: '🏪 Local Electronics / Robotics Shop',
    title: 'Tiny Brain Board (ESP32 or Raspberry Pi Pico 2) + 1.3" OLED Screen',
    qty: '1× board + 1× 4-wire I2C OLED',
    skillLabel: '🟢 Anyone Can Do',
    clerkScript:
      'Hi, I need 1× ESP32 DevKit with USB port and pins already soldered (OR 1× Raspberry Pi Pico 2 for USB drag-and-drop), plus 1× 1.3" SH1106 (or 0.96" SSD1306) 4-wire I2C screen.',
    watchOut:
      'DO NOT buy a bare chip without a USB port or soldered pins unless you own a soldering iron.',
    reuseTip: 'Same $5–$7 brain used in our Open E-Bike and Solar Cold Room kits!',
  },
  {
    id: 'soil-air-probes',
    tier: 'easy',
    store: '🏪 Electronics / Hobby / Aquarium Shop',
    title: '2× Capacitive Soil Probes + Air Temp/Humidity Sensor + Waterproof Soil Temp Probe',
    qty: '2× capacitive soil + 1× BME280/SHT31 + 1× DS18B20',
    skillLabel: '🟢 Anyone Can Do',
    clerkScript:
      'Hi, I need 2× capacitive soil moisture sensors (v1.2 or v2.0, 3.3 V), 1× BME280 or SHT31 3.3 V air temp/humidity module, and 1× waterproof stainless DS18B20 probe (2 m cable) with a 4.7 kΩ resistor.',
    watchOut:
      'DO NOT buy shiny bare-metal 2-prong resistive forks—they rust in 2 weeks and leach metal into your garden soil! Seal the top electronics edge of capacitive probes with silicone.',
    reuseTip: 'Waterproof DS18B20 probes can be salvaged from old aquarium thermostats.',
  },
  {
    id: 'solar-lifepo4',
    tier: 'shop',
    store: '🏪 Local Solar / Camping / Farm Shop',
    title: '10–20 W 12 V Solar Panel + Sealed 12.8 V LiFePO4 Battery + LiFePO4 Solar Controller',
    qty: '1× panel + 1× sealed 6–12 Ah LiFePO4 + 1× 10 A controller',
    skillLabel: '🟡 Local Solar Shop Help',
    clerkScript:
      'Hi, I need 1× 10–20 W 12 V off-grid solar panel, 1× sealed 12.8 V (6–12 Ah) LiFePO4 battery pack with built-in BMS safety board, and 1× 10 A 12 V solar charge controller with LiFePO4 (14.4 V) mode.',
    watchOut:
      'NEVER DIY a lithium battery from loose cells, and ALWAYS connect Battery FIRST then Solar Panel SECOND!',
    reuseTip: 'Surplus electric-fence or solar street-light 12 V panels work great.',
  },
  {
    id: 'fuse-buck-box',
    tier: 'easy',
    store: '🏪 Local Hardware / Auto Parts / Electrical Shop',
    title: '5 A Inline Fuse + Switch + 12 V→5 V Step-Down Box + IP65 Outdoor Box',
    qty: '1× 5 A fuse/holder + 1× buck + 1× outdoor box + glands',
    skillLabel: '🟢 Anyone Can Do',
    clerkScript:
      'Hi, I need 1× 5 A automotive inline blade fuse holder (+ spare fuses), 1× 12 V toggle switch, 1× 12 V-to-5 V (1 A+) buck converter, and 1× IP65 outdoor junction box with bottom cable glands.',
    watchOut:
      'Put the 5 A fuse on the RED (+) wire within 15 cm of the battery, and drill cable holes ONLY on the BOTTOM edge of the outdoor box!',
    reuseTip: 'A 12 V car dashcam hardwire 5 V buck kit makes a rugged, ready-sealed converter.',
  },
  {
    id: 'drip-valve',
    tier: 'shop',
    store: '🏪 Garden Center / Irrigation / Plumbing Shop',
    title: '12 V Normally-Closed (NC) Drip Valve + MOSFET Driver + 1N4007 Diode',
    qty: '1× 12 V DC NC valve + 1× MOSFET + 1× 1N4007 diode',
    skillLabel: '🟡 Local Garden Shop Help',
    clerkScript:
      'Hi, I need 1× 12 V DC Normally-Closed (NC) garden drip solenoid valve (zero-pressure gravity-fed type if using a rain barrel!) plus a manual shut-off ball valve.',
    watchOut:
      'DO NOT buy a 24 V AC lawn valve or pressurized-only valve for a rain barrel! Always connect the 1N4007 diode across the 12 V coil (silver stripe toward RED +12 V).',
    reuseTip: 'Salvage a 12 V DC NC solenoid from retired irrigation manifolds.',
  },
  {
    id: 'shade-shield',
    tier: 'easy',
    store: '🏪 Local 3D Print Shop — OR Any Garden Store!',
    title: 'White Solar Shade Shield for Air Sensor (PETG/ASA or 5 Plant Saucers)',
    qty: '1× vented white shade shield',
    skillLabel: '🟢 Anyone Can Do',
    clerkScript:
      'Hi, please print cad/radiation_shield.scad in WHITE outdoor PETG or ASA plastic (not PLA). Or I just need 5 small white plastic plant saucers + 3 long bolts!',
    watchOut:
      'DO NOT print outdoor shields in PLA plastic or dark colors—it warps in sunlight and ruins temperature readings.',
    reuseTip: 'Stacking 5 white plastic plant saucers or yogurt lids with spacers works identically with zero 3D printer!',
  },
  {
    id: 'bio-mic-lora',
    tier: 'optional',
    store: '🏪 Maker / Electronics Shop (Optional Add-On)',
    title: 'Bird/Pollinator Acoustic Mic (INMP441) + LoRa Radio (868/915 MHz) & SD Card',
    qty: '1× INMP441 mic + 1× SX1262/RFM95 LoRa + 1× SD module',
    skillLabel: '🟣 Optional (Skip Until Basic Hub Works)',
    clerkScript:
      'Hi, I need 1× INMP441 3.3 V I2S MEMS microphone, 1× SPI microSD module, and 1× SX1262/RFM95 LoRa module + antenna matched to our country’s legal frequency (868 MHz EU / 915 MHz US-AU).',
    watchOut:
      'NEVER power on a LoRa radio without its antenna firmly screwed in! Acoustic scoring runs on-device and never saves voice audio.',
    reuseTip: 'Skip LoRa entirely at first—the $2 microSD card logs 1+ full year offline.',
  },
];

export const PHOTO_SAFETY_PROMPT = `I am a beginner building an open-source 12 V solar permaculture garden hub and have NOT connected the battery or solar panel yet. Please inspect my photo for wiring mistakes before I power on:
1. Is the 5 A fuse placed on the RED (+) battery wire close to the battery?
2. Are any bare copper strands sticking out of screw terminals where they could short together?
3. Do RED (+) and BLACK (-) wires match + and - on the solar charge controller and 12 V-to-5 V converter?
4. Is the 1N4007 protection diode placed across the 12 V water valve with its silver band toward +12 V?
Give me a simple PASS or STOP checklist in plain everyday English.`;

export function renderLivePermacultureTip(params: BioHubSimParams, res: BioHubSimResult): string {
  const mulchNote =
    params.mulchCm < 4
      ? `Adding <strong>8–10 cm of straw or woodchip mulch</strong> on this bed could cut evaporation and save even more water!`
      : `Your <strong>${params.mulchCm} cm organic mulch layer</strong> is actively shielding soil microbes and reducing evaporation.`;
  return `
    <strong>Your Live 7-Day Permaculture Recipe:</strong>
    With <strong>${params.solarWatts} W solar</strong> + <strong>${params.batteryAh} Ah LiFePO4</strong>, your bed uses
    <strong>${res.totalWaterL.toFixed(0)} L</strong> over ${params.days} days (saving <strong>${res.waterSavedL.toFixed(0)} L / ${res.waterSavedPct.toFixed(0)}%</strong> vs. a blind daily timer).
    ${mulchNote}
  `;
}

export function renderShopkeeperCardsHtml(filter: SkillTier): string {
  const list = BIOHUB_SHOP_CARDS.filter((c) => {
    if (filter === 'all') return c.tier !== 'optional';
    return c.tier === filter;
  });

  return list
    .map(
      (c) => `
      <article class="shop-card">
        <div class="shop-top">
          <span class="store-tag">${c.store}</span>
          <span class="skill-pill skill-${c.tier}">${c.skillLabel}</span>
        </div>
        <h3>${c.title}</h3>
        <div class="qty-line">Qty: <strong>${c.qty}</strong></div>
        <div class="clerk-box">
          <span class="clerk-lbl">🗣️ Show or say to the shopkeeper:</span>
          <p>“${c.clerkScript}”</p>
        </div>
        <div class="dont-buy"><strong>⛔ Watch out:</strong> ${c.watchOut}</div>
        <div class="reuse-tip"><strong>♻️ Low-cost reuse:</strong> ${c.reuseTip}</div>
        <div class="card-foot no-print">
          <button type="button" class="btn-mini copy-card-btn" data-card-id="${c.id}">📋 Copy Clerk Script</button>
        </div>
      </article>
    `
    )
    .join('');
}
