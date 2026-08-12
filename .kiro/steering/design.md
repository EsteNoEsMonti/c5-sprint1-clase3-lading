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

---
colors:
  background: '#000000'
  on-background: '#FFFFFF'
  surface: '#111111'
  on-surface: '#E0E0E0'
  primary: '#D91921'
  on-primary: '#FFFFFF'
  secondary: '#2B2B2B'
  on-secondary: '#CCCCCC'
  surface-dim: '#1f0f0d'
  surface-bright: '#493432'
  surface-container-lowest: '#190a08'
  surface-container-low: '#291715'
  surface-container: '#2d1b19'
  surface-container-high: '#392523'
  surface-container-highest: '#44302d'
  on-surface-variant: '#e7bdb8'
  inverse-surface: '#fcdbd7'
  inverse-on-surface: '#402b29'
  outline: '#ad8884'
  outline-variant: '#5d3f3c'
  surface-tint: '#ffb4ac'
  primary-container: '#d91921'
  on-primary-container: '#ffeeec'
  inverse-primary: '#c00015'
  secondary-container: '#474746'
  on-secondary-container: '#b6b5b4'
  tertiary: '#98cbff'
  on-tertiary: '#003354'
  tertiary-container: '#0073b6'
  on-tertiary-container: '#ebf3ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ac'
  on-primary-fixed: '#410002'
  on-primary-fixed-variant: '#93000d'
  secondary-fixed: '#e4e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#cfe5ff'
  tertiary-fixed-dim: '#98cbff'
  on-tertiary-fixed: '#001d33'
  on-tertiary-fixed-variant: '#004a78'
  surface-variant: '#44302d'
typography:
  display: Oswald
  text: Roboto Mono
  display-lg:
    fontFamily: Oswald
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Oswald
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
  headline-md:
    fontFamily: Oswald
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-sm:
    fontFamily: Oswald
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Oswald
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  none: 0px
  sm: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  xxl: 64px
  xxxl: 128px
components:
  button-primary:
    background: '{colors.primary}'
    color: '{colors.on-primary}'
    border-radius: '{rounded.none}'
    padding: '{spacing.sm} {spacing.lg}'
    text-transform: uppercase
    font-family: '{typography.display}'
    font-weight: '700'
    border: none
  button-ghost:
    background: transparent
    color: '{colors.primary}'
    border: 2px solid {colors.primary}
    border-radius: '{rounded.none}'
    padding: '{spacing.sm} {spacing.lg}'
    text-transform: uppercase
    font-family: '{typography.display}'
    font-weight: '700'
  input-field:
    background: '{colors.background}'
    color: '{colors.on-background}'
    border: 1px solid {colors.secondary}
    border-radius: '{rounded.none}'
    padding: '{spacing.sm}'
    font-family: '{typography.text}'
  card:
    background: '{colors.surface}'
    color: '{colors.on-surface}'
    border: 1px solid {colors.secondary}
    border-radius: '{rounded.none}'
    padding: '{spacing.lg}'
  badge:
    background: '{colors.secondary}'
    color: '{colors.on-secondary}'
    border-radius: '{rounded.none}'
    padding: 4px {spacing.xs}
    font-family: '{typography.text}'
    text-transform: uppercase
    font-size: 0.75rem
name: High-Contrast Precision
---

