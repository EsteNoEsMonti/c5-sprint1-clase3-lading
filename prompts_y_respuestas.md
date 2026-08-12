```
hola, necesito que me ayudes a construir un prompt.



Quiero diseñar una web que simule una invitación oficial para unirse

al Imperio Galáctico (universo Star Wars). Es un proyecto educativo.



Tu tarea NO es diseñar. Tu tarea es:

- Hacerme todas las preguntas que necesites para tener el contexto completo.

- Analizar las casuísticas que yo no estoy contemplando.

- Al final, devolverme UN prompt final, listo para pegar en una

herramienta de diseño con IA (Google Stitch).



Restricciones que ya sé:

- Es una SPA web (no mobile app).

- El énfasis principal va en la LANDING PAGE.

- El tono tiene que ser institucional, imponente, casi propagandístico.



Empezá por las preguntas 
```

---

```
Act as an expert UI/UX Designer and Frontend Developer. 
Design a fully responsive Single Page Application (SPA) landing page for a fictional, totalitarian "Galactic Space Empire" military recruitment campaign. 

STYLE & ART DIRECTION:
- Theme: "Corporate Authoritarian" and Brutalist Sci-Fi. The vibe must be imposing, sleek, and strictly institutional. 
- Color Palette: Dark mode absolute. Deep blacks (#000000) and charcoal greys for backgrounds. Stark white for primary text to ensure strict accessibility and high contrast. Use intense crimson red (#E62020) EXCLUSIVELY for primary Call-to-Action (CTA) buttons, active states, and critical accents.
- Typography: Use a massive, heavy Sans-serif for headings (e.g., Inter, Montserrat, or Syncopate) and a Monospace font for small technical metadata or labels to simulate tactical computer terminals.

LAYOUT & SECTIONS:
1. Hero Section: Full viewport height (100vh). An oversized, imposing headline (e.g., "ORDER. PEACE. UNITY."), a brief propagandistic subheadline, and a prominent red CTA button saying "ENLIST TODAY".
2. The Empire's Promise: A 3-column grid outlining benefits (Galactic Security, Advanced Technology, Supreme Purpose) using minimalist, sharp iconography.
3. Career Divisions: 3 sleek cards displaying different paths (Assault Infantry, Starfighter Pilot, Imperial Engineering). 
4. Recruitment Form: A clean, strict form asking for "Citizen Identification", "Planet of Origin", and a dropdown for "Desired Division", followed by a large Submit button.

TECHNICAL & UX REQUIREMENTS:
- IP Filters: Do NOT use specific copyrighted names (no Star Wars, no Vader, no Stormtroopers). Stick to generic, menacing sci-fi imperial terms.
- Responsiveness: Must adapt perfectly to mobile screens (stacking grids to single columns, ensuring legible font sizes).
- Micro-interactions: Hover states should feel sharp, instant, and mechanical (e.g., solid red borders appearing on cards). Do not use soft, bouncy, or playful animations.
- Success State: Generate the UI state for what happens immediately after the form is submitted (e.g., replace the form with a stark confirmation message: "TRANSMISSION SECURED. AWAIT DEPLOYMENT ORDERS.").
```

design.md
```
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
```

---

```
---
inclusion: always
---

# Design System del proyecto

Este es el design system oficial de la landing. **Toda** la UI que generes
debe respetar estos tokens.

Reglas de aplicación:
- Traducí los tokens a clases de Tailwind v4 definidas en `@theme` en
  `src/index.css`. NO uses valores arbitrarios tipo `text-[#e50914]`.
- Si necesitás un color, tipografía o espaciado que no está en los tokens,
  avisame antes de inventarlo.
- Respetá el patrón color / on-color para garantizar contraste.
- HTML semántico y accesible siempre.

<!-- ↓ Acá va pegado el DESIGN.md completo (YAML + prosa) ↓ -->
```

---

```
Leé el design system en .kiro/steering/design.md y traducí los tokens
de colors, typography, rounded y spacing a variables @theme de Tailwind v4
en src/index.css.

- Un token = una variable CSS.
- Importá las fuentes de Google Fonts en el index.css.
- No escribas ningún componente todavía.
```

---

```
Adjunto el screenshot de la landing (_design-reference/landing.png) y
el HTML de referencia (_design-reference/landing.html).

Implementá SOLO la sección Hero, como src/components/Hero.jsx.

Requisitos:
- React + Tailwind v4, usando las variables @theme que ya definimos.
- Respetá el design system de .kiro/steering/design.md.
- HTML semántico: <section>, <h1>, <button>. Nada de <div onClick>.
- Mobile first y responsive (mobile y desktop).
- Sin useState: todavía no lo vimos en clase. Datos hardcodeados.
- export default y props desestructuradas si hace falta.
- Los textos, en español.

El HTML de referencia es SOLO para tomar estructura y medidas.
NO lo copies: traducilo a JSX componentizado y limpio.
```