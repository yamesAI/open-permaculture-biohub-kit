# Guía técnica de montaje, calibración y puesta en marcha (`BUILD-GUIDE.es.md`)

> **Lea [SAFETY.es.md](SAFETY.es.md) primero.** Este diseño necesita una revisión calificada antes de que alguien lo construya o lo use. No está certificado ni afirma cumplir ninguna norma.
>
> Traducción asistida por máquina, bienvenida la revisión por hablantes nativos. Versión de referencia: [BUILD-GUIDE.md](BUILD-GUIDE.md) (inglés) · [Français](BUILD-GUIDE.fr.md).
>
> ¿Es nuevo en electrónica? Lea primero [`START-HERE.md`](START-HERE.md) y [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md).

---

## 1. Resumen de arquitectura

El **Centro Abierto de Permacultura y Biodiversidad (*Open Permaculture & Biodiversity Hub*)** separa el control de riego crítico para la seguridad del registro inalámbrico opcional:

- **Bus de potencia (12,8 V LiFePO4):** Panel solar de 10–20 W y 12 V → controlador de carga LiFePO4 de 10 A → paquete sellado LiFePO4 de 12,8 V y 6–12 Ah (con fusible en línea de 5 A en el polo `+`).
- **Riel lógico (5 V → 3,3 V):** Convertidor reductor (buck) CC-CC dedicado de 12 V a 5 V que alimenta el ESP32 (o Raspberry Pi Pico 2).
- **Sensado de suelo y microclima:**
  - `2×` Sondas capacitivas de humedad de suelo (canales `ADC` `SOIL_1`, `SOIL_2`) promediadas con detección de fallos (protección contra cortocircuito y circuito abierto).
  - `BME280` o `SHT31` por I2C (`0x76` / `0x44`) dentro de un escudo blanco ventilado contra radiación solar (tipo Stevenson) → calcula el **Déficit de Presión de Vapor (VPD, kPa)** y la alerta de heladas.
  - Sonda impermeable 1-Wire `DS18B20` (resistencia *pull-up* de `4,7 kOhm`) para la temperatura de la zona radicular o de la pila de compost.
- **Salida de riego a prueba de fallos:** Un MOSFET de canal N de nivel lógico conmuta la electroválvula de 12 V **Normalmente Cerrada (NC)** (resistencia *pull-down* de compuerta de `10 kOhm` + diodo *flyback* `1N4007` en paralelo con la bobina).
- **Biodiversidad y comunicaciones fuera de red (opcionales):**
  - Micrófono MEMS I2S `INMP441` → calcula periódicamente en el propio dispositivo el Índice de Complejidad Acústica (`bio_idx` de 0 a 100) en la banda de 2–8 kHz sin almacenar audio sin procesar.
  - Transceptor LoRa `SX1262` / `RFM95` (ajustado a su región: `EU868` / `US915` / `AU915`) + registrador microSD por SPI.

---

## 2. Calibración en dos puntos de la humedad del suelo

Las sondas capacitivas varían ligeramente según el fabricante y la textura del suelo (arena, arcilla o compost). Ejecute siempre una calibración de 2 minutos antes de activar el riego automático:

1. Selle los componentes SMD expuestos en la parte superior de cada sonda capacitiva con silicona de curado neutro o recubrimiento conformado (*conformal coating*); **NO** cubra los electrodos inferiores de medición.
2. Lea el valor bruto del ADC en **aire seco** (`SOIL_RAW_DRY`, normalmente ~2850–3100 en el ADC de 12 bits del ESP32).
3. Sumerja la sonda hasta su línea blanca de profundidad en **agua limpia** y anote `SOIL_RAW_WET` (normalmente ~1150–1350).
4. Introduzca ambos valores en `firmware/src/config.h` junto con los umbrales de riego de su cultivo:
   - `SOIL_DRY_START_PCT`: por defecto `32%` (inicia el pulso de riego cuando la humedad radicular baja de este valor)
   - `SOIL_WET_STOP_PCT`: por defecto `52%` (detiene el pulso cuando la humedad se recupera o al vencer `MAX_PULSE_MIN`)
   - `MAX_PULSE_MIN`: por defecto `15 min` (duración máxima continua de un solo pulso antes de la pausa obligatoria)
   - `MIN_COOLDOWN_MIN`: por defecto `90 min` (permite que el agua percole hasta el sensor radicular antes de volver a medir)
   - `MAX_DAILY_LITERS`: por defecto `60 L` (límite diario estricto contra inundaciones)

---

## 3. Compilación y carga del firmware (desarrolladores)

```bash
cd firmware

# Ejecutar pruebas unitarias portables en la PC (no requiere microcontrolador)
pio test -e native

# Compilar y cargar en ESP32 DevKit
pio run -e esp32dev -t upload

# O compilar para Raspberry Pi Pico 2 (salida .uf2 en .pio/build/pico2/firmware.uf2)
pio run -e pico2
```

*(Para usuarios sin experiencia en código: use ESP Web Tools en el navegador o arrastrar y soltar `.uf2` en Pico 2 tal como se indica en [`START-HERE.md`](START-HERE.md).)*

---

## 4. Lista de verificación para instalación en campo y puesta en marcha

- [ ] **Verificación del fusible de 5 A:** Fusible en línea instalado en el cable ROJO (`+`) de la batería a menos de 15 cm del borne.
- [ ] **Prueba de polaridad y tirón:** `+`/`−` verificados con multímetro antes de cerrar el interruptor principal; batería conectada al controlador solar ANTES del panel solar.
- [ ] **Escudo de radiación:** Sensor de aire montado a 1,2–1,5 m del suelo dentro del escudo blanco ventilado, lejos de paredes metálicas oscuras.
- [ ] **Profundidad de las sondas de suelo:** Sonda 1 colocada en la zona radicular activa (10–15 cm de profundidad) cerca de un gotero; Sonda 2 colocada en el borde radicular o bajo el acolchado (*mulch*).
- [ ] **Prueba de diodo *flyback* y válvula a prueba de fallos:** Active un pulso de prueba de 30 segundos y luego APAGUE el interruptor principal: confirme que el agua deja de fluir de inmediato (comportamiento de válvula `NC`).
- [ ] **Prueba de bloqueo por fallo de sensor:** Desconecte una sonda de suelo y compruebe que el firmware entra en `FAULT_SENSOR` y se niega a abrir la válvula.
- [ ] **Verificación de antena LoRa (si está instalada):** Antena firmemente enroscada en el conector SMA ANTES de encender; confirme que la banda de frecuencia regional cumple la legislación local.
