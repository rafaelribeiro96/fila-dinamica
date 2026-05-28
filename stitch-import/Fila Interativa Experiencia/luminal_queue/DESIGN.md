---
name: Luminal Queue
colors:
  surface: '#101412'
  surface-dim: '#101412'
  surface-bright: '#363a38'
  surface-container-lowest: '#0b0f0d'
  surface-container-low: '#191c1a'
  surface-container: '#1d201e'
  surface-container-high: '#272b29'
  surface-container-highest: '#323633'
  on-surface: '#e0e3df'
  on-surface-variant: '#bfc9c2'
  inverse-surface: '#e0e3df'
  inverse-on-surface: '#2d312f'
  outline: '#89938d'
  outline-variant: '#3f4944'
  surface-tint: '#90d5b7'
  primary: '#fbfffa'
  on-primary: '#003828'
  primary-container: '#aaf0d1'
  on-primary-container: '#2a6f57'
  inverse-primary: '#246a52'
  secondary: '#ffb2bc'
  on-secondary: '#551e29'
  secondary-container: '#733641'
  on-secondary-container: '#f4a2ad'
  tertiary: '#fffeff'
  on-tertiary: '#303221'
  tertiary-container: '#e3e3cb'
  on-tertiary-container: '#646552'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#abf1d2'
  primary-fixed-dim: '#90d5b7'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#00513b'
  secondary-fixed: '#ffd9dd'
  secondary-fixed-dim: '#ffb2bc'
  on-secondary-fixed: '#3a0915'
  on-secondary-fixed-variant: '#70343e'
  tertiary-fixed: '#e4e4cc'
  tertiary-fixed-dim: '#c8c8b0'
  on-tertiary-fixed: '#1b1d0e'
  on-tertiary-fixed-variant: '#474836'
  background: '#101412'
  on-background: '#e0e3df'
  surface-variant: '#323633'
typography:
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 20px
  margin: 32px
---

## Brand & Style
The design system is engineered for a high-fidelity, premium ticketing and queue management experience. It targets a sophisticated audience that values efficiency and high-end aesthetics. The visual language blends **Minimalism** with a **Minimalist 3D Aesthetic**, utilizing depth and soft light to guide the user through complex wait-state data.

The UI should evoke a sense of calm authority and technical precision. By combining dark mode foundations with soft, glowing accents, the interface feels less like a stressful waiting room and more like a curated, tech-forward concierge service. The presence of subtle gradients and translucent layers creates a "living" interface that feels responsive and high-end.

## Colors
The palette is built on a "Deep Charcoal" base to provide a cinematic, low-fatigue backdrop for long-duration viewing. 

- **Primary (Mint Green):** Reserved exclusively for positive states, successful actions, and active "In-Progress" queue indicators. It should be used as a glowing accent.
- **Secondary (Rose Gold):** Applied to interactive elements like primary buttons and high-priority highlights. This adds a layer of warmth and luxury to the cold tech aesthetic.
- **Neutral (Cream):** Used for primary text and subtle borders to ensure high legibility against the dark background without the harshness of pure white.
- **System States:** Error states should utilize a desaturated red, while warnings use a muted amber, keeping the focus on the Mint and Rose Gold accents.

## Typography
The typography strategy employs a dual-font approach to balance personality with utility. **Montserrat** is used for headlines to provide a bold, geometric, and modern feel that aligns with the "tech interface" aesthetic. **Inter** is used for all body text, queue data, and labels to ensure maximum readability and a systematic feel.

Numeric data in the queue should use tabular figures from the Inter family to ensure that countdowns and ticket numbers remain aligned and easy to scan at a glance.

## Layout & Spacing
The layout follows a **Modular 3-Column Fixed-Fluid-Fixed Grid** for desktop environments:
1. **Left Column (Fixed 320px):** Navigation and Profile status.
2. **Center Column (Fluid):** The primary Queue Monitor and dynamic ticket updates.
3. **Right Column (Fixed 380px):** Contextual details, secondary actions, and promotional accents.

The system utilizes an 8px base rhythm. On mobile devices, the 3-column layout collapses into a single vertical stack, prioritized by urgency: Current Ticket Status > Global Queue Data > Navigation. Padding is increased in the fluid center column to maintain the minimalist, airy aesthetic.

## Elevation & Depth
Depth is achieved through a combination of **Glassmorphism** and **Tonal Layering**. 

- **Surface Level 0:** The #121212 background.
- **Surface Level 1 (Cards):** A slightly lighter charcoal (#1E1E1E) with a 1px inner border of Cream at 10% opacity.
- **Surface Level 2 (Modals/Active Items):** Semi-transparent layers with a 20px backdrop blur, creating a "frosted glass" effect.
- **Shadows:** Avoid heavy black shadows. Instead, use "Soft Glows" for elevated elements. Primary elements (Mint) should have a soft, low-opacity outer glow (`0 8px 24px rgba(170, 240, 209, 0.15)`) to simulate light emission.
- **3D Effect:** Use subtle linear gradients (top-left to bottom-right) on cards to suggest a light source from the top-left corner.

## Shapes
The shape language is consistently **Rounded** (8px base). This softens the high-contrast dark theme and makes the interface feel more approachable. 

- **Standard Elements:** Buttons, input fields, and queue chips use a 0.5rem (8px) radius.
- **Large Containers:** Main dashboard modules and modal windows use a 1rem (16px) radius for a more distinct structural presence.
- **Interactive States:** On hover, roundedness should remain constant, but the inner border thickness or glow intensity should increase to signify interactivity.

## Components

### Buttons
Primary buttons use a **Rose Gold gradient** (from #B76E79 to #94555F) with Cream text. Secondary buttons are "Ghost" style with a Cream border at 20% opacity and a hover state that fills with a soft Rose Gold glow.

### Queue Chips
Status indicators (e.g., "In Line," "Ready," "Delayed") use the Mint Green palette. "Ready" states should pulsed slightly using a CSS opacity animation to draw immediate attention.

### Input Fields
Fields are dark-filled (#1E1E1E) with a bottom-only border in Cream (15% opacity). On focus, the border transitions to a full 1px Mint Green outline with a subtle inner shadow to create a recessed 3D look.

### Cards & Modules
All containers must feature a subtle gradient and a 1px border. The header of each card should be separated by a thin, low-opacity divider. 

### Progress Indicators
Progress bars should be thin (4px) and use a Mint Green gradient. The "glow" effect follows the progress tip to emphasize movement and activity.