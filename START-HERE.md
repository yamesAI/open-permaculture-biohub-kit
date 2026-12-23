# Start Here: Complete Beginner's Guide (No Engineering Needed!)

**Never wired a sensor or touched code before? You picked the easiest kit in our whole library!**

This project uses safe **12 V solar power** (like a small car battery—never dangerous house wall power). It checks how dry your soil actually is, waters your plants automatically only when needed, and can even listen for returning birds and bees!

> **Important Safety Rule:** Read [SAFETY.md](SAFETY.md) before turning on power. These open plans are not certified. Always put the 5 A safety fuse on the red battery wire and buy a sealed battery with a built-in safety board.

---

## Can I Build This With Zero Experience?

- **Time needed:** 1 relaxed afternoon (about 3–5 hours total).
- **Tools you need at home:** Small screwdriver, wire cutters or strong scissors, electrical tape, silicone caulk (to waterproof the soil probe top), zip ties, and a basic \$10 voltage tester (multimeter).
- **Skill levels used in this guide:**
  - 🟢 **Anyone Can Do This:** Simple hand tools and plug-in wires.
  - 🟡 **DIY with Care or Local Shop Help:** Ask a local garden/hardware shop about hose fittings or ask a solar shop to check your battery settings.
  - 🔴 **Never Improvise:** Never connect household wall AC power (120 V / 230 V) and never build a raw lithium battery from loose cells!

---

## What Are the 5 Main Pieces? (Plain-English Picture)

![Open-Source Solar Permaculture Garden & Biodiversity Hub — Beginner Cutaway Overview](docs/images/biohub-5-pieces-overview.jpg)

Think of your garden hub like 5 helpful farm workers:

1. **The Sun Catcher & Tank (Solar Panel + Sealed Battery):** A small 12 V solar panel charges a safe sealed lithium-iron (`LiFePO4`) battery so your garden hub runs day and night.
2. **The Safety Weak-Link (5 A Fuse + Switch):** A cheap car fuse on the red wire—if wires ever touch by accident, it breaks instantly so nothing melts.
3. **The Soil Fingers (Capacitive Soil Probes + Air Sensor):** Coated plastic probes feel whether plant roots are thirsty, while a tiny air sensor watches heat and humidity.
4. **The Smart Water Tap (12 V Normally-Closed Valve):** Stays tightly **closed** whenever power is off. Opens for short watering bursts only when the soil is genuinely dry.
5. **The Tiny Brain + Screen (\$5 Computer Board):** Reads your probes, shows live garden health on a mini screen, and optionally counts bird and pollinator sounds (without recording voices).

---

## Step-by-Step Visual Cheat Sheet (Print or Save to Phone)

![12V Solar Permaculture Irrigation & Sensor Hub — 4-Step Beginner Safety & Assembly Guide](docs/images/biohub-step-by-step-guide.jpg)

---

## Step 0: Where Do I Buy Parts?

Do **not** stress over the technical spreadsheet yet.
Open **[SHOPPING-GUIDE.md](SHOPPING-GUIDE.md)** on your phone or print the cards from our website!

- Every part is grouped by **which real neighborhood store to visit** (hardware store, garden shop, solar shop, electronics shop).
- Each card has an exact **"Show This to the Shopkeeper"** sentence and a **"Watch out"** mistake warning.
- **Start with `[CORE]` items first.** Skip the radio antenna and microphone until your soil sensor and screen work!

---

## Step 1: Your 10-Minute "First Win" (At Your Kitchen Table!) 🟢

Test the tiny \$5 brain board before buying solar panels or digging in the garden!

**Parts needed right now:** 1× ESP32 (or Raspberry Pi Pico 2) brain board, 1× mini 4-wire screen, 1× USB cable
**Tools needed right now:** Any computer with Chrome/Edge browser

1. Plug the brain board into your computer using a USB data cable.
2. **No-code install option:**
   - **If using a Raspberry Pi Pico 2:** Hold the tiny white `BOOTSEL` button while plugging in USB. A drive pops up like a USB stick—drag and drop the `.uf2` file onto it!
   - **If using an ESP32:** Use a 1-click browser installer (**ESP Web Tools** in Chrome/Edge, or the Android `ESPFlash` app) once a release `.bin` is published. *(Developers compiling from source can use [BUILD-GUIDE.md](BUILD-GUIDE.md).)*
3. Plug the 4 wires of the mini screen into the brain board (`+` to `3.3V`, `-` to `GND`).

> **✋ Stop and Check Your Work (30 seconds):**
> - Does the mini screen light up and show soil/battery numbers?
> - If yes, celebrate—you just set up the garden brain! Unplug USB before wiring.

---

## Step 2: Waterproof & Test Your Soil Probes in a Glass of Water 🟢

**Parts needed right now:** 2× capacitive soil moisture probes, silicone caulk (or nail polish), 1 glass of water
**Tools needed right now:** Paper towel, small brush or fingertip

1. **Waterproof the top edge first:** Put a thin layer of clear silicone caulk over the tiny electronic parts near the top plug of each soil probe (keep the lower sensing blade uncoated). Let it dry.
2. Plug one probe into the brain board and hold it dry in the air—write down the "Dry" number shown on screen.
3. Dip the lower blade (below the white line!) into a glass of tap water—write down the "Wet" number.

> **✋ Stop and Check Your Work (30 seconds):**
> - Did the reading smoothly change from near `0%` in air to near `100%` in water?
> - If it stays stuck at `0%` or `100%`, check the 3 probe wires (`+`, `-`, signal) before going outside!

---

## Step 3: Put Together the Weatherproof Box & Solar Power (Battery UNPLUGGED!) 🟡

**STOP — Order Guard:** Keep the solar panel covered with cardboard and the battery **UNPLUGGED** while connecting wires!

**Parts needed right now:** Outdoor box, solar charge controller, 5 A fuse + switch, 12 V-to-5 V step-down box, 12 V water valve + switch module + protection diode
**Tools needed right now:** Screwdriver, wire cutters, electrical tape, zip ties

1. Drill cable holes on the **BOTTOM** of your weatherproof box only (never the top lid, so rain cannot leak in!).
2. Put the **5 A fuse** and ON/OFF switch on the **RED (+)** wire right next to the battery terminal.
3. Connect the small `1N4007` protection diode across the two wires of the 12 V water valve (silver stripe touching the **RED `+12 V`** side). This tiny \$0.10 part protects your brain board from electrical kickback!

> **✋ Stop and Check Your Work (30 seconds):**
> - Gently tug every screw-terminal wire—nothing should pull loose.
> - Confirm every **RED (+)** wire connects only to `+` and every **BLACK (−)** wire connects only to `−`.

---

## Step 4: 📸 30-Second Phone Photo Safety Check (Before Connecting Battery!)

Before hooking up the battery, snap **one bright overhead photo** of your open weatherproof box. Send it to a knowledgeable friend or paste it into Gemini / any vision AI with this exact message:

> "I am a beginner building an open-source 12 V solar permaculture garden hub and have NOT connected the battery or solar panel yet. Please inspect my photo for wiring mistakes before I power on:
> 1. Is the 5 A fuse placed on the RED (+) battery wire close to the battery?
> 2. Are any bare copper strands sticking out of screw terminals where they could short together?
> 3. Do RED (+) and BLACK (−) wires match `+` and `−` on the solar charge controller and 12 V-to-5 V converter?
> 4. Is the protection diode placed across the 12 V water valve with its silver band toward `+12 V`?
> Give me a simple PASS or STOP checklist in plain everyday English."

---

## Step 5: Safe Power-Up & Water Bucket Test 🟢

**Remember the golden solar rule:** Connect **Battery FIRST**, then **Solar Panel SECOND**!

1. Plug in the battery (with switch OFF), then flip the switch ON. Verify the solar controller screen shows about `13.2 V` and your mini screen lights up.
2. Uncover and connect the solar panel wires (`+` to `+`, `−` to `−`). Verify the charging icon appears in sunlight.
3. Hook your 12 V water valve to a bucket or garden hose with a manual shut-off valve upstream. Lift the soil probe out into dry air—wait for the valve to click open, then dip the probe in wet soil and confirm the valve shuts off!

---

## Plain-English Troubleshooting ("If Something Goes Wrong")

| What You See | Likely Cause | Simple 1-Line Fix |
|---|---|---|
| **Mini screen stays dark** | Blown 5 A fuse or loose 5 V converter wire | Switch OFF, inspect the 5 A fuse, and check the 5 V output with your \$10 voltage tester. |
| **Water barely trickles from rain barrel** | Wrong valve type (pressurized instead of gravity-fed) | Rain barrels need a **zero-pressure gravity-fed** 12 V valve—standard hose valves need tap pressure! |
| **Water valve never turns on when soil is dry** | Fault lock (probe unplugged) or daily safety limit reached | Check the mini screen for `FAULT` or `BUDGET`—firmware blocks watering if a probe reads broken! |
| **Air temperature reads 10 °C too hot in sun** | Air sensor sitting in direct sunlight | Move the air sensor inside the white 3D-printed (or stacked plant-saucer) shade shield. |
| **Battery drains overnight** | Solar panel shaded or charge controller set to Lead-Acid | Move panel into full sun and switch charge controller battery setting to `LiFePO4` (`14.4 V`). |

*Ready for LoRa long-range radio setup, soil calibration math, or bird/pollinator acoustic scoring? See [BUILD-GUIDE.md](BUILD-GUIDE.md) and [docs/WIRING.md](docs/WIRING.md).*
