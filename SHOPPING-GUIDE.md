# Local Shopping Guide — "Show This to the Shopkeeper" Cards (EN / ES / FR)

> Built from [`BOM.csv`](BOM.csv) (all 16 items covered). **Start with items marked `[CORE]` (1–13) first**—skip `OPTIONAL` microphone and LoRa radio parts until your soil sensor, mini screen, and water valve work!
>
> Print this page or show each card on your phone at real neighborhood stores. Every part is generic and available worldwide—zero proprietary brand lock-in.

![Open-Source Solar Permaculture Garden & Biodiversity Hub — Cutaway Overview](docs/images/biohub-5-pieces-overview.jpg)

## Skill Legend
- 🟢 **Anyone Can Do This:** Basic household tools, safe 5 V / 12 V plug-in wiring.
- 🟡 **DIY with Care or Local Shop Help:** Ask a local garden/irrigation or solar shop clerk to confirm hose fittings or LiFePO4 battery settings.
- 🔴 **Never Improvise:** Never wire household wall power (`120 V / 230 V AC`) or build a raw lithium pack from loose cells!

---

# Printable "Show This to the Shopkeeper" Quick Cards (EN / ES / FR)

## Card 1 · Neighborhood Hardware, Garden Center & Irrigation Shop

### English
> **Hello! I am building a small 12 V solar drip-irrigation hub for a garden bed. I need:**
> 1. One **12 V DC Normally-Closed (NC) irrigation solenoid valve** (`1/2"` or `3/4"` to fit my hose). *If using a rain barrel, please make sure it is a **zero-pressure gravity-fed** valve!*
> 2. One simple **manual shut-off ball valve** (to install upstream of the solenoid).
> 3. One **outdoor IP65 weatherproof plastic junction box (~20×15×10 cm)** + **4× waterproof PG7/PG9 cable glands**.
> 4. **2 m of 18 AWG red/black power wire**, **22 AWG sensor wire**, **neutral-cure clear silicone caulk** (for waterproofing soil probe tops), electrical tape, PTFE tape, and zip ties.
>
> **❌ DO NOT BUY IF:**
> - The solenoid coil says **`24 V AC`** (lawn sprinkler valve) or **`120 V / 230 V AC`** — it MUST be **`12 V DC`**!
> - The valve is **Normally-Open (NO)** — it MUST be **Normally-Closed (NC)** so power loss stops water immediately!
> - You are using a rain barrel and the valve requires pressurized tap water (must say **zero-pressure / gravity-fed**).

### Español (Ferretería / Vivero / Tienda de Riego)
> **Hola, estoy armando un sistema solar de riego por goteo de 12 V para mi huerto. Necesito:**
> 1. Una **electroválvula de riego de 12 V CC Normalmente Cerrada (NC)** de `1/2"` o `3/4"` *(si uso tinaco o barril de lluvia, necesito que sea de **presión cero / gravedad**)*.
> 2. Una **llave de paso manual de bola** sencilla (para poner antes de la electroválvula).
> 3. Una **caja de conexiones exterior estanca IP65 (~20×15×10 cm)** + **4× prensaestopas impermeables PG7/PG9**.
> 4. **2 m de cable rojo/negro 18 AWG**, cable fino **22 AWG** para sensores, **silicona transparente neutra** (para sellar las sondas), cinta aislante, cinta de teflón y cinchos.
>
> **❌ NO COMPRAR SI:** La bobina dice **`24 V CA`** o **`120/230 V CA`** (debe ser **`12 V CC`**), si la válvula es **Normalmente Abierta (NA/NO)** en lugar de **Normalmente Cerrada (NC)**, o si requiere presión de red cuando usará agua por gravedad.

### Français (Quincaillerie / Jardinerie / Magasin d'Irrigation)
> **Bonjour, je construis un petit système d'irrigation solaire goutte-à-goutte en 12 V. Il me faut :**
> 1. Une **électrovanne d'arrosage 12 V CC Normalement Fermée (NF/NC)** en `1/2"` ou `3/4"` *(pour un récupérateur d'eau de pluie, modèle **pression zéro / gravitaire**)*.
> 2. Une simple **vanne d'arrêt manuelle à boisseau sphérique** (à poser en amont).
> 3. Un **boîtier de dérivation extérieur étanche IP65 (~20×15×10 cm)** + **4× presse-étoupes étanches PG7/PG9**.
> 4. **2 m de câble rouge/noir 18 AWG**, du fil capteur **22 AWG**, du **silicone neutre transparent**, du ruban isolant, du ruban PTFE et des colliers.
>
> **❌ NE PAS ACHETER SI :** La bobine indique **`24 V CA`** ou **`230 V CA`** (elle DOIT être en **`12 V CC`**), si la vanne est **Normalement Ouverte (NO)** au lieu de **Normalement Fermée (NF/NC)**, ou si elle exige de la pression pour une cuve gravitaire.

---

## Card 2 · Local Solar, Camping & Battery Shop

### English
> **Hello! I need a small 12 V off-grid solar power kit for a garden sensor & water valve:**
> 1. One **10 W–20 W 12 V rigid solar panel** (electric-fence or camper size, `Voc ~21 V`).
> 2. One **10 A 12 V solar charge controller** with a **`LiFePO4` (`14.4 V`)** battery profile.
> 3. One **sealed 12.8 V (6 Ah to 12 Ah) LiFePO4 battery pack** with a documented **built-in BMS safety board** *(include low-temp `< 0 °C` charge cutoff if you live in a freezing climate)*.
> 4. One **5 A automotive inline blade fuse holder (`32 V+ DC`)** + **2 spare 5 A fuses** + one **12 V DC weatherproof toggle switch**.
> 5. One **12 V-to-5 V (`>= 1 A`) DC-DC buck step-down converter**.
>
> **❌ DO NOT BUY IF:**
> - Someone offers **raw loose lithium cells** without a sealed case and internal BMS.
> - The solar charge controller only supports Lead-Acid and has **no LiFePO4 (`14.4 V`) mode** (or cannot disable Lead-Acid equalization).
> - You forget the **5 A fuse** for the RED (`+`) battery wire!

### Español (Tienda Solar / Camping / Baterías)
> **Hola, necesito un pequeño kit solar de 12 V para sensores de jardín y una válvula de agua:**
> 1. Un **panel solar rígido de 12 V de 10 W a 20 W** (tipo cerca eléctrica o camping).
> 2. Un **controlador de carga solar de 10 A y 12 V con modo `LiFePO4` (`14,4 V`)**.
> 3. Una **batería sellada LiFePO4 de 12,8 V (6 Ah a 12 Ah) con placa de seguridad BMS integrada** *(con corte por frío `< 0 °C` si hay heladas)*.
> 4. Un **portafusible en línea de cuchilla de 5 A** + **2 fusibles de repuesto de 5 A** + un **interruptor estanco de 12 V CC**.
> 5. Un **convertidor reductor CC-CC (buck) de 12 V a 5 V (`>= 1 A`)**.
>
> **❌ NO COMPRAR SI:** Son **celdas sueltas de litio sin BMS**, o un controlador solar sin perfil **`LiFePO4`** (14,4 V).

### Français (Magasin Solaire / Camping / Batteries)
> **Bonjour, il me faut un petit kit solaire 12 V autonome pour des capteurs de jardin et une électrovanne :**
> 1. Un **panneau solaire rigide 12 V de 10 W à 20 W** (type clôture électrique ou camping-car).
> 2. Un **régulateur de charge solaire 10 A 12 V avec mode `LiFePO4` (`14,4 V`)**.
> 3. Une **batterie scellée LiFePO4 12,8 V (6 Ah à 12 Ah) avec carte BMS intégrée** *(avec coupure de charge `< 0 °C` en climat gélif)*.
> 4. Un **porte-fusible en ligne 5 A** + **2 fusibles de rechange 5 A** + un **interrupteur étanche 12 V CC**.
> 5. Un **convertisseur abaisseur CC-CC (buck) 12 V vers 5 V (`>= 1 A`)**.
>
> **❌ NE PAS ACHETER SI :** Ce sont des **cellules lithium nues sans BMS**, ou un régulateur solaire dépourvu de profil **`LiFePO4`** (14,4 V).

---

## Card 3 · Local Electronics / Robotics / Maker Shop

### English
> **Hello! I need the brain board, sensors, and valve driver for a 3.3 V / 12 V smart garden hub:**
> 1. One **ESP32-WROOM-32 DevKit with USB port & pins already soldered** *(OR **Raspberry Pi Pico 2 (RP2350)** for easiest USB drag-and-drop)* + **USB data cable** (not charge-only!).
> 2. One **1.3" SH1106 (or 0.96" SSD1306) 4-wire 3.3 V I2C OLED display**.
> 3. Two **corrosion-resistant capacitive soil moisture sensors (v1.2 or v2.0, 3.3 V)**.
> 4. One **BME280 or SHT31 3.3 V I2C air temperature/humidity sensor** + one **waterproof stainless DS18B20 temperature probe (2 m cable) + `4.7 kΩ` resistor**.
> 5. One **3.3 V logic-level N-channel MOSFET driver module** + **`10 kΩ` pull-down resistor** + **`1N4007` (or `1N5819`) flyback diode** *(mandatory to protect the brain from solenoid kickback!)*.
> 6. *(Optional add-ons — skip for first build)* One **INMP441 3.3 V I2S MEMS microphone**, one **SX1262 / RFM95 LoRa module + matched antenna for our country's legal ISM band** (`868 MHz` EU / `915 MHz` Americas-AU / `433 MHz`), and one **3.3 V SPI microSD card module + 16 GB card**.
>
> **❌ DO NOT BUY IF:**
> - The soil sensors are **shiny bare-metal 2-prong resistive forks** (they rust in 2 weeks and leach metal into vegetable beds — MUST be **capacitive v1.2/v2.0**!).
> - The USB cable is **charge-only** (no data wires) or the ESP32 has **no soldered pins** (unless you solder).
> - You buy a LoRa radio **without checking your country's legal frequency** or power it on without its antenna attached!

### Español (Tienda de Electrónica / Robótica / Maker)
> **Hola, necesito la placa, sensores y controlador de válvula para un huerto inteligente de 3,3 V / 12 V:**
> 1. Un **ESP32-WROOM-32 DevKit con USB y pines ya soldados** *(O **Raspberry Pi Pico 2 (RP2350)**)* + **cable USB de datos** (no solo carga).
> 2. Una **pantalla OLED I2C de 3,3 V (1,3" SH1106 o 0,96" SSD1306)**.
> 3. Dos **sensores capacitivos de humedad de suelo (v1.2 o v2.0, 3,3 V)**.
> 4. Un **sensor de aire BME280 o SHT31 (3,3 V I2C)** + una **sonda impermeable DS18B20 (cable 2 m) + resistencia de `4,7 kΩ`**.
> 5. Un **módulo MOSFET de nivel lógico de 3,3 V** + **resistencia de `10 kΩ`** + **diodo *flyback* `1N4007`** (obligatorio para proteger la placa).
> 6. *(Opcional)* Micrófono I2S **INMP441**, módulo LoRa **SX1262/RFM95** con antena en la frecuencia legal local (`868` o `915 MHz`) y lector **microSD SPI + tarjeta 16 GB**.
>
> **❌ NO COMPRAR SI:** Son **sondas resistivas de metal desnudo con 2 puntas** (se oxidan en 2 semanas; DEBEN ser **capacitivas v1.2/v2.0**), o un cable USB de **solo carga**.

### Français (Magasin d'Électronique / Robotique / Maker)
> **Bonjour, il me faut la carte, les capteurs et le pilote de vanne pour un hub de jardin 3,3 V / 12 V :**
> 1. Une carte **ESP32-WROOM-32 DevKit avec USB et broches déjà soudées** *(OU **Raspberry Pi Pico 2 (RP2350)**)* + **câble USB de données**.
> 2. Un **écran OLED I2C 3,3 V (1,3" SH1106 ou 0,96" SSD1306)**.
> 3. Deux **sondes capacitives d'humidité du sol (v1.2 ou v2.0, 3,3 V)**.
> 4. Un **capteur d'air BME280 ou SHT31 (3,3 V I2C)** + une **sonde étanche DS18B20 (câble 2 m) + résistance `4,7 kΩ`**.
> 5. Un **module MOSFET niveau logique 3,3 V** + **résistance `10 kΩ`** + **diode de roue libre `1N4007`** (obligatoire).
> 6. *(En option)* Microphone I2S **INMP441**, module LoRa **SX1262/RFM95** avec antenne sur la bande légale locale (`868` ou `915 MHz`) et module **microSD SPI + carte 16 Go**.
>
> **❌ NE PAS ACHETER SI :** Les sondes de sol sont des **fourches résistives en métal nu** (rouillent en 2 semaines — il faut des **sondes capacitives v1.2/v2.0** !), ou si le câble USB ne fait que la charge.

---

## Card 4 · Local 3D Print Shop — OR Zero-3D-Printer Plant-Saucer Hack!

### English
> **Hello! Please 3D-print these outdoor parts from [`cad/`](cad/) in WHITE outdoor PETG or ASA plastic (NOT PLA):**
> 1. `cad/radiation_shield.scad` — white vented solar shade shield for the air sensor.
> 2. `cad/soil_probe_cap.scad` — protective rain cap for the top of the capacitive soil probes.
> 3. `cad/solar_post_bracket.scad` — simple bracket for mounting the small solar panel & junction box.
>
> **❌ DO NOT BUY IF:** The print shop uses **PLA** (melts and warps in direct summer sun) or **dark black plastic** for the air-sensor shield (heats up in sun and ruins temperature accuracy!).
> **Zero-3D-Printer Hack:** Stack **5 cheap white plastic flower-pot saucers** from any garden store with `1 cm` spacers on 3 long bolts—works identically!

### Español (Servicio de Impresión 3D)
> **Hola, por favor imprima [`cad/radiation_shield.scad`](cad/radiation_shield.scad), [`cad/soil_probe_cap.scad`](cad/soil_probe_cap.scad) y [`cad/solar_post_bracket.scad`](cad/solar_post_bracket.scad) en PETG o ASA BLANCO para exteriores (NO PLA).**
>
> **❌ NO COMPRAR SI:** Quieren imprimir en **PLA** (se deforma al sol) o plástico **oscuro** para el escudo del sensor de aire. *(Sin impresora 3D: apile 5 platos blancos de maceta con separadores de 1 cm.)*

### Français (Service d'Impression 3D)
> **Bonjour, veuillez imprimer [`cad/radiation_shield.scad`](cad/radiation_shield.scad), [`cad/soil_probe_cap.scad`](cad/soil_probe_cap.scad) et [`cad/solar_post_bracket.scad`](cad/solar_post_bracket.scad) en PETG ou ASA BLANC extérieur (JAMAIS en PLA).**
>
> **❌ NE PAS ACHETER SI :** L'impression est en **PLA** (ramollit au soleil) ou en plastique **foncé** pour l'abri du capteur d'air. *(Sans imprimante 3D : empilez 5 soucoupes blanches de pots de fleurs avec des entretoises de 1 cm !)*

---

# Detailed Item-by-Item Breakdown (All 16 `BOM.csv` Items)

## 🏪 Local Garden Center / Hardware & Plumbing Shop

### [CORE · BOM #11] 12 V Normally-Closed (NC) Drip Solenoid Valve + MOSFET Switch + 1N4007 Diode (Qty: 1)
- **Skill level:** 🟡 DIY with Care or Local Garden Shop Help
- **Show/say to the shopkeeper:** *"Hi, I need **1× 12 V DC Normally-Closed (NC) garden drip solenoid valve** (1/2" or 3/4" to fit my hose). If I am using a rain barrel, please make sure it is a **zero-pressure gravity-fed** valve! I also need a simple manual shut-off ball valve."*
- **Watch out (Anti-Mistake Guard):** DO NOT buy a standard `24 V AC` lawn sprinkler valve or a pressurized-only valve for a low-pressure rain barrel—it won't open! Always fit a `$0.10` `1N4007` flyback diode across the 12 V valve coil (silver stripe toward `+12 V`) and a `10 kΩ` pull-down resistor on the MOSFET gate.
- **Free / low-cost reuse option:** Salvage a 12 V DC NC valve from a retired irrigation manifold (verify coil says `12V DC`, not `24V AC`).

### [CORE · BOM #12] Weatherproof Outdoor Junction Box & Cable Glands (Qty: 1)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **1× outdoor IP65 weatherproof plastic electrical box (~20×15×10 cm)**, 4× waterproof PG7/PG9 cable glands, 2 m of 18 AWG red/black power wire, 22 AWG sensor wire, silicone caulk, and electrical tape."*
- **Watch out (Anti-Mistake Guard):** Drill cable holes ONLY on the **bottom edge** of the box and form a small U-shaped drip loop so rain can never run inside!
- **Free / low-cost reuse option:** Repurpose an old CCTV, telecom, or outdoor junction box.

---

## 🏪 Local Solar / Camping / Farm Supply Shop

### [CORE · BOM #6 & #8] 10 W–20 W 12 V Solar Panel + 10 A LiFePO4 Solar Charge Controller (Qty: 1 each)
- **Skill level:** 🟡 DIY with Care or Local Solar Shop Help
- **Show/say to the shopkeeper:** *"Hi, I need **1× small 10 W–20 W 12 V off-grid solar panel** (electric-fence or camper size, Voc ~21 V) plus **1× 10 A 12 V solar charge controller with a LiFePO4 (`14.4 V`) battery mode**."*
- **Watch out (Anti-Mistake Guard):** Always connect **Battery FIRST**, then **Solar Panel SECOND** so you don't damage the charge controller!
- **Free / low-cost reuse option:** Surplus electric-fence or solar street-light 12 V panels (test open-circuit voltage ~20 V in sunlight).

### [CORE · BOM #7] Sealed 12.8 V LiFePO4 Battery Pack (6–12 Ah) with Built-In Safety Board (Qty: 1)
- **Skill level:** 🟡 Sealed Pack ONLY — Never DIY Raw Cells
- **Show/say to the shopkeeper:** *"Hi, I need **1× sealed 12.8 V (6 Ah to 12 Ah) LiFePO4 solar/alarm battery pack with a built-in BMS safety board**."*
- **Watch out (Anti-Mistake Guard):** NEVER build a raw battery from loose lithium cells, and NEVER charge LiFePO4 below `0 °C` (32 °F) without low-temperature cutoff!
- **Free / low-cost reuse option:** Certified second-life telecom or solar-light LiFePO4 packs.

### [CORE · BOM #9 & #10] 5 A Inline DC Fuse Holder + Switch + 12 V-to-5 V Buck Converter (Qty: 1 set)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **1× 5 A automotive inline blade fuse holder (+ 2 spare 5 A fuses)**, **1× 12 V DC toggle switch**, and **1× 12 V-to-5 V (1 A+) DC-DC step-down converter**."*
- **Watch out (Anti-Mistake Guard):** Put the 5 A fuse on the **RED (+)** wire within `15 cm` of the battery! *(Note: a 32 V automotive blade fuse is safe for this 12 V kit—unlike 48 V e-bikes.)*
- **Free / low-cost reuse option:** Repurpose a 12 V car dashcam hardwire 5 V buck adapter.

---

## 🏪 Local Electronics / Robotics / Maker Shop

### [CORE · BOM #1 & #5] ESP32 DevKit (or [ALTERNATIVE · BOM #14] Raspberry Pi Pico 2) + 1.3" I2C OLED Screen (Qty: 1 each)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **1× ESP32 DevKit with USB port and pins already soldered** (OR **1× Raspberry Pi Pico 2 (RP2350)** for easiest USB drag-and-drop), plus **1× 1.3" SH1106 (or 0.96" SSD1306) 4-wire 3.3 V I2C OLED screen** and a USB data cable."*
- **Watch out (Anti-Mistake Guard):** DO NOT buy a bare microchip without a USB port or soldered pins unless you own a soldering iron, and avoid charge-only USB cords.
- **Free / low-cost reuse option:** Reuse from any school robotics or IoT project (same \$5–\$7 brain used across all our kits!).

### [CORE · BOM #2, #3 & #4] 2× Capacitive Soil Moisture Probes + BME280/SHT31 Air Sensor + DS18B20 Waterproof Temp Probe
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **2× corrosion-resistant capacitive soil moisture sensors (v1.2 or v2.0, 3.3 V)**, **1× BME280 or SHT31 3.3 V air temp/humidity sensor**, and **1× waterproof stainless DS18B20 temperature probe (2 m cable) + 4.7 kΩ resistor**."*
- **Watch out (Anti-Mistake Guard):** DO NOT buy shiny bare-metal 2-prong resistive soil forks! They rust in 2 weeks and leach copper/zinc into your vegetable bed. Always seal the top electronics edge of capacitive probes with silicone!
- **Free / low-cost reuse option:** Salvage waterproof DS18B20 probes from old aquarium thermostats or solar hot-water controllers.

---

## 🏪 Local 3D Print Shop — OR Zero-3D-Printer Plant-Saucer Hack!

### [CORE · BOM #13] White Solar Radiation Shade Shield, Probe Caps & Solar Bracket (Qty: 1 set)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, please print `cad/radiation_shield.scad`, `cad/soil_probe_cap.scad`, and `cad/solar_post_bracket.scad` in **white outdoor PETG or ASA plastic** (NOT PLA)."*
- **Watch out (Anti-Mistake Guard):** DO NOT use dark plastic or PLA (melts in hot sun and ruins temperature readings).
- **Zero-3D-Printer Hack:** Stack **5 cheap white plastic flower-pot saucers** from any garden store with `1 cm` spacers on 3 long bolts—works identically!

---

## 🏪 Optional Add-Ons (Skip Until Your Basic Garden Hub Works!)

### [OPTIONAL-BIO · BOM #15] INMP441 I2S MEMS Microphone (Bird & Pollinator Biodiversity Index)
- **Skill level:** 🟢 Anyone Can Do This
- **Show/say to the shopkeeper:** *"Hi, I need **1× INMP441 3.3 V I2S digital MEMS microphone breakout**."*
- **Watch out (Anti-Mistake Guard):** Cover the tiny mic port with a breathable waterproof membrane (like thin Tyvek/ePTFE) so rain doesn't block sound. Our firmware scores 2–8 kHz wildlife activity on-device and never saves voice audio!

### [OPTIONAL-COMMS · BOM #16] LoRa Radio Module (SX1262 / RFM95) + SPI MicroSD Logger
- **Skill level:** 🟡 Check Local Legal Radio Band First!
- **Show/say to the shopkeeper:** *"Hi, I need **1× SX1262 or RFM95 LoRa transceiver + matched SMA antenna for my country's legal ISM frequency** (868 MHz in Europe/Africa, 915 MHz in Americas/Australia, 433 MHz where permitted) plus a **3.3 V SPI microSD card module + 16 GB microSD card**."*
- **Watch out (Anti-Mistake Guard):** **NEVER power on a LoRa transmitter without its antenna firmly screwed in**—it can permanently burn out the radio chip!
