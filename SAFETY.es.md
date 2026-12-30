# Reglas de seguridad, radio y privacidad (`SAFETY.es.md`)

> Traducción asistida por máquina, necesita revisión por un hablante nativo. La versión de referencia es [SAFETY.md](SAFETY.md) (inglés); si hay diferencias, vale la versión en inglés.

> **Aviso importante:** `open-permaculture-biohub-kit` consiste **únicamente en planos de diseño abiertos gratuitos bajo licencia MIT**. Estos planos **no están certificados** (sin certificación UL, CE, FCC ni certificaciones eléctricas o de radio regionales). Los constructores son responsables del montaje seguro, la protección eléctrica, la normativa local de radiofrecuencia y el cumplimiento de privacidad.

---

## 1. Seguridad en CC solar de muy baja tensión (12 V) y baterías

Aunque 12 V CC es mucho más seguro que la corriente alterna doméstica (120 V / 230 V CA), una batería LiFePO4 de 12,8 V puede entregar **decenas de amperios** en un cortocircuito y derretir cables delgados.

1. **Instale siempre un fusible CC de 5 A en el cable ROJO (`+`) de la batería** a menos de 15 cm del borne de la batería.
2. **Nunca arme un paquete de baterías de litio/LiFePO4 con celdas sueltas en casa.** Compre un paquete sellado de 12,8 V LiFePO4 con una placa de seguridad **BMS (*Battery Management System*)** interna documentada.
3. **Orden de conexión del controlador solar:** Conecte siempre la **Batería PRIMERO** y el **Panel Solar SEGUNDO** (y desconecte el Panel Solar PRIMERO y la Batería AL FINAL). Invertir este orden puede dañar los controladores PWM económicos.
4. **Protección de LiFePO4 en climas fríos:** Las baterías LiFePO4 **NO deben cargarse por debajo de 0 °C (32 °F)**: puede producirse deposición metálica permanente en las celdas y riesgo de fallo. En climas con heladas, utilice un paquete LiFePO4 con corte integrado de carga por baja temperatura o entierre la caja aislada de la batería por debajo de la línea de congelación.
5. **Nunca mezcle corriente alterna de red (CA) con este kit:** NO conecte válvulas de riego de 120 V / 230 V CA ni cargadores de CA dentro de esta caja. Utilice exclusivamente electroválvulas de 12 V CC.

---

## 2. Riego a prueba de fallos y prevención de inundaciones

Las válvulas automatizadas pueden vaciar toda una cisterna de agua de lluvia o inundar un invernadero si el software se bloquea o un cable se rompe.

1. **Solo válvula Normalmente Cerrada (NC):** Utilice siempre una electroválvula de **12 V CC Normalmente Cerrada (NC)** para que cualquier corte de energía, fusible fundido o bloqueo del microcontrolador cierre inmediatamente el paso de agua.
2. **Diodo *flyback* obligatorio:** Instale siempre un diodo *flyback* `1N4007` (o `1N5819`) en paralelo con la bobina de la electroválvula de 12 V (con la banda plateada hacia `+12 V`). Sin él, el pico inductivo al apagar la bobina destruirá el MOSFET y el ESP32.
3. **Protección contra inundaciones en hardware y firmware:** El firmware aplica estrictamente un pulso máximo de riego individual (`MAX_PULSE_MIN`, por defecto 15 min), una pausa mínima de absorción (`MIN_COOLDOWN_MIN`, por defecto 90 min), un presupuesto diario de volumen de agua (`MAX_DAILY_LITERS`) y bloqueo automático si una sonda de suelo marca cortocircuito (`< 5%` bruto) o desconexión (`> 98%` bruto).
4. **Válvula manual física de corte/derivación:** Instale una llave de bola mecánica sencilla aguas arriba de la electroválvula para que cualquiera pueda cerrar el agua o regar manualmente la cama incluso si se retira la electrónica.

---

## 3. Protección de privacidad acústica de biodiversidad

Si instala el micrófono MEMS `INMP441` opcional para monitorear la biodiversidad de aves y polinizadores:
1. **Puntuación espectral solo en el dispositivo:** El firmware de referencia calcula únicamente métricas numéricas de energía por banda / Índice de Complejidad Acústica (ACI) en la banda de fauna de 2–8 kHz — **no se guarda ni se transmite ningún audio de voz**.
2. **Respete a vecinos y espacios públicos:** Coloque los nodos acústicos en zonas agrícolas o de hábitat lejos de viviendas privadas y etiquete claramente las cajas de monitoreo comunitario.

---

## 4. Cumplimiento de radiofrecuencia LoRa (módulo opcional)

Si instala la radio LoRa opcional (`SX1262` / `RFM95`):
1. **Use la banda ISM legal de su país:**
   - **Europa / África / partes de Asia:** `868 MHz` (`EU868`)
   - **América del Norte y del Sur / Australia / Nueva Zelanda:** `915 MHz` (`US915` / `AU915`)
   - **Verifique la normativa local** (ciclo de trabajo y límites de potencia de transmisión; p. ej., ciclo de trabajo del 1 % en EU868).
2. **Nunca encienda un transmisor LoRa sin su antena conectada:** Transmitir sin una antena adaptada puede quemar de forma permanente el chip amplificador de radio.
