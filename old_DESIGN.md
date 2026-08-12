---
colors:
  background: "#000000"
  on-background: "#FFFFFF"
  surface: "#111111"
  on-surface: "#E0E0E0"
  primary: "#D91921"
  on-primary: "#FFFFFF"
  secondary: "#2B2B2B"
  on-secondary: "#CCCCCC"

typography:
  display: "Oswald"
  text: "Roboto Mono"

rounded:
  none: "0px"
  sm: "2px"

spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  xxl: "64px"
  xxxl: "128px"

components:
  button-primary:
    background: "{colors.primary}"
    color: "{colors.on-primary}"
    border-radius: "{rounded.none}"
    padding: "{spacing.sm} {spacing.lg}"
    text-transform: "uppercase"
    font-family: "{typography.display}"
    font-weight: "700"
    border: "none"
  button-ghost:
    background: "transparent"
    color: "{colors.primary}"
    border: "2px solid {colors.primary}"
    border-radius: "{rounded.none}"
    padding: "{spacing.sm} {spacing.lg}"
    text-transform: "uppercase"
    font-family: "{typography.display}"
    font-weight: "700"
  input-field:
    background: "{colors.background}"
    color: "{colors.on-background}"
    border: "1px solid {colors.secondary}"
    border-radius: "{rounded.none}"
    padding: "{spacing.sm}"
    font-family: "{typography.text}"
  card:
    background: "{colors.surface}"
    color: "{colors.on-surface}"
    border: "1px solid {colors.secondary}"
    border-radius: "{rounded.none}"
    padding: "{spacing.lg}"
  badge:
    background: "{colors.secondary}"
    color: "{colors.on-secondary}"
    border-radius: "{rounded.none}"
    padding: "4px {spacing.xs}"
    font-family: "{typography.text}"
    text-transform: "uppercase"
    font-size: "0.75rem"
---

## Brand & Style

### 1. Concepto General: Brutalismo Institucional
El diseño debe transmitir orden, jerarquía y eficiencia absoluta. No hay lugar para la amigabilidad, la calidez ni el diseño orgánico. Todo el lenguaje visual está construido para hacer sentir al usuario que está interactuando con una terminal militar de un régimen totalitario intergaláctico. Las formas son duras, los contrastes son agresivos y el layout debe sentirse rígido e inflexible.

### 2. Uso del Color
La paleta se restringe a lo esencial para maximizar el impacto psicológico:
- **Background & Surface (El Vacío y la Maquinaria):** El uso de `#000000` (negro absoluto) y `#111111` elimina cualquier distracción, emulando el espacio profundo y las instalaciones militares.
- **Primary (La Fuerza y la Urgencia):** El rojo `#D91921` actúa como un ancla visual violenta. Se utiliza exclusivamente en acciones críticas (el botón de reclutamiento) o alertas, dictando exactamente dónde debe mirar el usuario.
- **Contraste Semántico:** Siguiendo el patrón `color / on-color`, garantizamos una legibilidad perfecta. El texto principal sobre negro es blanco puro, y sobre superficies secundarias se atenúa levemente (`#E0E0E0` o `#CCCCCC`) para establecer jerarquías sin perder el contraste necesario para la accesibilidad.

### 3. Tipografía
Se han seleccionado dos familias tipográficas de Google Fonts que contrastan entre sí pero comparten una naturaleza mecánica:
- **Oswald (Display):** Su estructura alta, condensada y gruesa evoca directamente a los pósters de propaganda militar y al diseño constructivista. Ocupa mucho espacio vertical y transmite imposición y autoridad en los títulos.
- **Roboto Mono (Texto):** Representa la tecnología y la interfaz de terminal. Al ser de ancho fijo, le otorga al texto de lectura, metadatos y formularios un aspecto de "código fuente" o interfaz táctica de computadora, reforzando la inmersión de ciencia ficción.

### 4. Espaciado y Formas
- **Múltiplos de 8px:** El sistema de espaciado matemático (8, 16, 24, 32, etc.) crea un ritmo predecible y estricto. La cuadrícula nunca se rompe, reflejando el orden del Imperio.
- **Bordes Rectos (0px):** Las curvas suaves transmiten empatía y confort (características ausentes en el Imperio). Por lo tanto, el `border-radius` está seteado en `0px`. Todos los componentes (botones, inputs, tarjetas) son rectángulos afilados y hostiles.

### 5. Componentes Clave
- **Button (Primary & Ghost):** Pesados y contundentes. Utilizan la fuente *Oswald* en mayúsculas. No tienen sombras suaves (`box-shadow`); si requieren elevación, se utilizarán bordes sólidos o desplazamientos duros (hard shadows).
- **Inputs & Cards:** Se funden con el fondo utilizando bordes delgados de color secundario (`#2B2B2B`). Esto da la sensación de ser paneles integrados en la estructura de una nave, más que elementos flotantes en una página web.