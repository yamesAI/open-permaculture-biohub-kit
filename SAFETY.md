# Safety, Radio & Privacy Rules (`SAFETY.md`)

> **Important Notice:** `open-permaculture-biohub-kit` consists of **free, MIT-licensed open-source design plans only**. These plans are **not certified** (no UL, CE, FCC, or regional radio/electrical certification). Builders are responsible for safe assembly, electrical protection, local radio regulations, and privacy compliance.

---

## 1. Extra-Low-Voltage 12 V Solar DC & Battery Safety

Even though 12 V DC is far safer than household mains AC (120 V / 230 V), a 12.8 V LiFePO4 battery can still deliver **dozens of amps** into a short circuit and melt thin wires!

1. **Always fit a 5 A DC fuse on the RED (`+`) battery wire** within 15 cm of the battery terminal.
2. **Never build a raw lithium/LiFePO4 battery pack from loose cells at home.** Buy a sealed 12.8 V LiFePO4 pack with a documented internal **BMS (Battery Management System)** safety board.
3. **Solar Charge Controller Connect Order:** Always connect the **Battery FIRST**, then the **Solar Panel SECOND** (and disconnect Solar Panel FIRST, Battery LAST). Reversing this order can damage cheap PWM controllers.
4. **Cold-Climate LiFePO4 Protection:** LiFePO4 batteries **must NOT be charged below 0 °C (32 °F)**—permanent cell plating and hazard can occur. In freezing climates, use a LiFePO4 pack with built-in low-temperature charge cutoff or bury the insulated battery box below frost depth.
5. **Never mix Mains AC with this kit:** Do NOT wire 120 V / 230 V AC irrigation valves or AC chargers into this enclosure. Use 12 V DC solenoids only.

---

## 2. Fail-Safe Irrigation & Flood Prevention

Automated valves can drain an entire farm rainwater cistern or flood a greenhouse if software hangs or a wire breaks.

1. **Normally-Closed (NC) Valve Only:** Always use a **12 V DC Normally-Closed (NC)** solenoid valve so any power cut, blown fuse, or MCU crash immediately closes the water line.
2. **Flyback Diode Mandatory:** Always place a `1N4007` (or `1N5819`) flyback diode across the 12 V solenoid coil (silver stripe toward `+12 V`). Without it, the coil's inductive kickback spike will destroy the MOSFET and ESP32.
3. **Hardware & Firmware Flood Guard:** Firmware enforces a strict maximum single watering pulse (`MAX_PULSE_MIN`, default 15 min), minimum soak cooldown (`MIN_COOLDOWN_MIN`, default 90 min), daily water volume budget (`MAX_DAILY_LITERS`), and automatic lockout if a soil sensor reads shorted (`< 5%` raw) or disconnected (`> 98%` raw).
4. **Physical Manual Bypass:** Install a simple mechanical ball valve upstream of the solenoid so anyone can shut off or manually water the bed even if electronics are removed.

---

## 3. Acoustic Biodiversity Privacy Guard

If you fit the optional `INMP441` MEMS microphone for bird/pollinator biodiversity monitoring:
1. **Edge-Only Spectral Scoring:** The reference firmware computes only numeric band energy / Acoustic Complexity Index (ACI) metrics in the 2–8 kHz wildlife band—**no raw voice audio is saved or transmitted**.
2. **Respect Neighbors & Public Spaces:** Place acoustic nodes in agricultural/habitat zones away from private residences and clearly label community monitoring boxes.

---

## 4. LoRa Radio Frequency Compliance (Optional Module)

If you fit the optional LoRa radio (`SX1262` / `RFM95`):
1. **Match Your Country's Legal ISM Band:**
   - **Europe / Africa / parts of Asia:** `868 MHz` (`EU868`)
   - **North & South America / Australia / NZ:** `915 MHz` (`US915` / `AU915`)
   - **Check local regulations** (duty cycle, transmit power limits, e.g., 1% duty cycle in EU868).
2. **Never Power On a LoRa Transmitter Without Its Antenna Attached:** Transmitting without a matched antenna can permanently burn out the radio amplifier chip.
