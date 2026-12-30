# Règles de sécurité, radio et confidentialité (`SAFETY.fr.md`)

> Traduction assistée par machine, à faire relire par un locuteur natif. La version de référence est [SAFETY.md](SAFETY.md) (anglais) ; en cas de différence, la version anglaise prévaut.

> **Avis important :** `open-permaculture-biohub-kit` consiste **uniquement en plans de conception open-source gratuits sous licence MIT**. Ces plans **ne sont pas certifiés** (aucune certification UL, CE, FCC ni homologation électrique ou radio régionale). Les constructeurs sont responsables de la sécurité du montage, de la protection électrique, de la réglementation radio locale et du respect de la vie privée.

---

## 1. Sécurité solaire 12 V très basse tension CC et batterie

Même si le 12 V CC est bien plus sûr que le secteur domestique (120 V / 230 V CA), une batterie LiFePO4 de 12,8 V peut délivrer **des dizaines d'ampères** lors d'un court-circuit et faire fondre des fils fins !

1. **Installez toujours un fusible CC 5 A sur le fil ROUGE (`+`) de la batterie** à moins de 15 cm de la borne batterie.
2. **Ne fabriquez jamais un pack lithium/LiFePO4 maison à partir de cellules nues.** Achetez un pack scellé 12,8 V LiFePO4 muni d'une carte de sécurité **BMS (*Battery Management System*)** interne documentée.
3. **Ordre de raccordement du régulateur solaire :** Branchez toujours la **Batterie EN PREMIER**, puis le **Panneau Solaire EN SECOND** (et débranchez le Panneau Solaire EN PREMIER, la Batterie EN DERNIER). Inverser cet ordre peut endommager les régulateurs PWM économiques.
4. **Protection LiFePO4 par temps froid :** Les batteries LiFePO4 **ne doivent JAMAIS être chargées en dessous de 0 °C (32 °F)** — un placage permanent des cellules et un danger peuvent survenir. En climat gélif, utilisez un pack LiFePO4 avec coupure de charge basse température intégrée ou enterrez le boîtier isolé sous la limite hors-gel.
5. **Ne mélangez jamais le secteur CA avec ce kit :** Ne câblez JAMAIS d'électrovannes d'arrosage 120 V / 230 V CA ni de chargeurs secteur dans ce boîtier. Utilisez uniquement des électrovannes 12 V CC.

---

## 2. Irrigation à sécurité intrinsèque et prévention des inondations

Les vannes automatisées peuvent vider toute une citerne d'eau de pluie ou inonder une serre si le logiciel se fige ou si un fil se rompt.

1. **Vanne Normalement Fermée (NF/NC) uniquement :** Utilisez toujours une électrovanne **12 V CC Normalement Fermée (NF/NC)** afin que toute coupure de courant, fusible grillé ou plantage du microcontrôleur ferme immédiatement la conduite d'eau.
2. **Diode de roue libre (*flyback*) obligatoire :** Placez toujours une diode de roue libre `1N4007` (ou `1N5819`) aux bornes de la bobine 12 V de l'électrovanne (bande argentée vers le `+12 V`). Sans elle, la surtension inductive de la bobine détruira le MOSFET et l'ESP32.
3. **Protection anti-inondation matérielle et logicielle :** Le firmware impose strictement une impulsion maximale d'arrosage (`MAX_PULSE_MIN`, par défaut 15 min), une pause minimale d'infiltration (`MIN_COOLDOWN_MIN`, par défaut 90 min), un volume d'eau journalier maximal (`MAX_DAILY_LITERS`) et un verrouillage automatique si une sonde de sol est en court-circuit (`< 5%` brut) ou débranchée (`> 98%` brut).
4. **Vanne manuelle physique en amont :** Installez une simple vanne à boisseau sphérique mécanique en amont de l'électrovanne afin que chacun puisse couper l'eau ou arroser manuellement la planche même si l'électronique est retirée.

---

## 3. Protection de la vie privée pour le suivi acoustique

Si vous ajoutez le microphone MEMS `INMP441` optionnel pour le suivi de la biodiversité (oiseaux/pollinisateurs) :
1. **Calcul spectral uniquement en local :** Le firmware de référence calcule uniquement des indicateurs numériques d'énergie par bande / Indice de Complexité Acoustique (ACI) dans la bande faune 2–8 kHz — **aucun audio vocal brut n'est enregistré ni transmis**.
2. **Respectez les voisins et les espaces publics :** Placez les nœuds acoustiques dans des zones agricoles ou d'habitat loin des habitations privées et étiquetez clairement les boîtiers communautaires.

---

## 4. Conformité radiofréquence LoRa (module optionnel)

Si vous ajoutez la radio LoRa optionnelle (`SX1262` / `RFM95`) :
1. **Respectez la bande ISM légale de votre pays :**
   - **Europe / Afrique / certaines régions d'Asie :** `868 MHz` (`EU868`)
   - **Amérique du Nord et du Sud / Australie / Nouvelle-Zélande :** `915 MHz` (`US915` / `AU915`)
   - **Vérifiez la réglementation locale** (rapport cyclique et limites de puissance d'émission, par ex. 1 % en EU868).
2. **Ne mettez jamais sous tension un émetteur LoRa sans son antenne vissée :** Émettre sans antenne adaptée peut griller définitivement l'amplificateur radio.
