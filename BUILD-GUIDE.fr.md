# Guide technique de montage, de calibration et de mise en service (`BUILD-GUIDE.fr.md`)

> **Lisez [SAFETY.fr.md](SAFETY.fr.md) d'abord.** Cette conception doit être revue par une personne qualifiée avant toute construction ou utilisation. Non certifiée, aucune conformité revendiquée.
>
> Traduction assistée par machine, relecture par des locuteurs natifs bienvenue. Version de référence : [BUILD-GUIDE.md](BUILD-GUIDE.md) (anglais) · [Español](BUILD-GUIDE.es.md).
>
> Débutant en électronique ? Lisez d'abord [`START-HERE.md`](START-HERE.md) et [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md).

---

## 1. Vue d'ensemble de l'architecture

Le **Hub Ouvert de Permaculture et de Biodiversité (*Open Permaculture & Biodiversity Hub*)** sépare la commande d'irrigation critique pour la sécurité de la journalisation sans fil optionnelle :

- **Bus de puissance (12,8 V LiFePO4) :** Panneau solaire 10–20 W 12 V → régulateur de charge LiFePO4 10 A → pack scellé LiFePO4 12,8 V 6–12 Ah (avec fusible en ligne 5 A sur le `+`).
- **Rail logique (5 V → 3,3 V) :** Convertisseur abaisseur (buck) CC-CC dédié 12 V vers 5 V alimentant l'ESP32 (ou le Raspberry Pi Pico 2).
- **Mesure du sol et du microclimat :**
  - `2×` Sondes capacitives d'humidité du sol (voies `ADC` `SOIL_1`, `SOIL_2`) moyennées avec détection de défaut (garde court-circuit / circuit ouvert).
  - `BME280` ou `SHT31` en I2C (`0x76` / `0x44`) dans un abri blanc ventilé anti-rayonnement (type Stevenson) → calcule le **Déficit de Pression de Vapeur (VPD, kPa)** et l'alerte de gel.
  - Sonde étanche 1-Wire `DS18B20` (résistance *pull-up* de `4,7 kOhm`) pour la température racinaire ou du tas de compost.
- **Sortie d'irrigation à sécurité intrinsèque :** Un MOSFET canal N à niveau logique commande l'électrovanne 12 V **Normalement Fermée (NF/NC)** (résistance *pull-down* de grille `10 kOhm` + diode de roue libre `1N4007` aux bornes de la bobine).
- **Biodiversité et communications hors réseau (optionnelles) :**
  - Microphone MEMS I2S `INMP441` → calcule périodiquement en local l'Indice de Complexité Acoustique (`bio_idx` 0–100) dans la bande 2–8 kHz sans jamais stocker d'audio brut.
  - Émetteur-récepteur LoRa `SX1262` / `RFM95` (bande régionale : `EU868` / `US915` / `AU915`) + enregistreur microSD sur SPI.

---

## 2. Calibration en deux points de l'humidité du sol

Les sondes capacitives varient légèrement selon le fabricant et la texture du sol (sable, argile, compost). Effectuez toujours une calibration de 2 minutes avant d'activer l'irrigation automatique :

1. Étanchéifiez les composants CMS exposés sur le haut de chaque sonde capacitive avec du silicone neutre ou un vernis de tropicalisation (*conformal coating*) — **NE couvrez PAS** les électrodes de mesure inférieures.
2. Relevez la valeur brute ADC à l'**air sec** (`SOIL_RAW_DRY`, typiquement ~2850–3100 sur l'ADC 12 bits de l'ESP32).
3. Plongez la sonde jusqu'à sa ligne blanche de profondeur dans de l'**eau propre** et notez `SOIL_RAW_WET` (typiquement ~1150–1350).
4. Saisissez les deux valeurs dans `firmware/src/config.h` ainsi que les seuils d'arrosage de votre culture :
   - `SOIL_DRY_START_PCT` : par défaut `32%` (démarre une impulsion d'arrosage sous cette humidité racinaire)
   - `SOIL_WET_STOP_PCT` : par défaut `52%` (arrête l'impulsion une fois l'humidité rétablie ou à l'expiration de `MAX_PULSE_MIN`)
   - `MAX_PULSE_MIN` : par défaut `15 min` (durée maximale continue d'une impulsion avant la pause obligatoire)
   - `MIN_COOLDOWN_MIN` : par défaut `90 min` (laisse l'eau percoler jusqu'au capteur racinaire avant une nouvelle mesure)
   - `MAX_DAILY_LITERS` : par défaut `60 L` (plafond journalier strict anti-inondation)

---

## 3. Compilation et flashage du firmware (développeurs)

```bash
cd firmware

# Exécuter les tests unitaires portables sur PC (sans microcontrôleur)
pio test -e native

# Compiler et flasher sur ESP32 DevKit
pio run -e esp32dev -t upload

# Ou compiler pour Raspberry Pi Pico 2 (fichier .uf2 dans .pio/build/pico2/firmware.uf2)
pio run -e pico2
```

*(Pour les non-programmeurs : utilisez ESP Web Tools dans le navigateur ou le glisser-déposer `.uf2` sur Pico 2 comme indiqué dans [`START-HERE.md`](START-HERE.md).)*

---

## 4. Liste de contrôle d'installation sur le terrain et de mise en service

- [ ] **Contrôle du fusible 5 A :** Fusible en ligne installé sur le fil ROUGE (`+`) batterie à moins de 15 cm de la borne.
- [ ] **Test de polarité et de traction :** `+`/`−` vérifiés au multimètre avant de fermer l'interrupteur principal ; batterie branchée au régulateur solaire AVANT le panneau solaire.
- [ ] **Abri anti-rayonnement :** Capteur d'air monté à 1,2–1,5 m du sol dans l'abri blanc ventilé, loin des parois métalliques sombres.
- [ ] **Profondeur des sondes de sol :** Sonde 1 placée dans la zone racinaire active (10–15 cm de profondeur) près d'un goutteur ; Sonde 2 placée en bordure racinaire ou sous le paillage.
- [ ] **Test de diode de roue libre et de vanne à sécurité intrinsèque :** Déclenchez une impulsion de test de 30 secondes puis COUPEZ l'alimentation principale — vérifiez que l'eau s'arrête instantanément (comportement de vanne `NF/NC`).
- [ ] **Test de verrouillage sur défaut capteur :** Débranchez une sonde de sol et vérifiez que le firmware passe en `FAULT_SENSOR` et refuse d'ouvrir la vanne.
- [ ] **Vérification de l'antenne LoRa (si installée) :** Antenne fermement vissée sur le connecteur SMA AVANT la mise sous tension ; confirmez que la bande de fréquences correspond à la réglementation locale.
