# Technical Design: Core Waitroom Experience

This document details the architectural layout, components hierarchy, design system tokens integration, and state management flow.

---

## 1. Component Hierarchy

```
App
└── QueueProvider (QueueContext)
    └── Layout (Responsive Grid / Stack)
        ├── Navigation (Top Bar)
        ├── MainContent
        │   ├── ShowCatalog (Screen 1: Show Discovery)
        │   ├── QueueMonitor (Screen 2: Animated Waitroom)
        │   └── CheckoutScreen (Screen 3: Ticket purchase)
        ├── LeftSidebar
        │   └── RhythmGame (Mode Game with keys A/S/D)
        └── RightSidebar
            └── MediaHub (Spotify Playlist Widget & YouTube clip)
```

---

## 2. Global State Management (QueueContext)

The core waitroom relies on a central React Context to synchronize state updates:

- **State Fields**:
  - `currentScreen`: `'catalog' | 'queue' | 'checkout'`
  - `selectedShow`: `{ title, date, location, price, image }`
  - `queuePosition`: Number (starts at 312, decrements by random `5-15` every 10s)
  - `waitTime`: Number (starts at 8 min, decrements down to 0)
  - `isPlayingAudio`: Boolean
  - `currentSong`: String
  - `highScores`: Array of `{ name, score }`

- **Effects**:
  - **10-second Queue Ticker**: An active `setInterval` decrements `queuePosition` when `currentScreen === 'queue'`.
  - When `queuePosition <= 1`, set `queuePosition = 1` and unlock the "Comprar Ingressos" button.

---

## 3. Design System Integration (Luminal Queue Tokens)

We translate the tokens from [DESIGN.md](file:///c:/Users/rafaelRibeiro/Documents/Pessoal/Trabalho%20Fila%20Animada/stitch-import/Fila%20Interativa%20Experiencia/luminal_queue/DESIGN.md) into Tailwind utility classes:

### Color Palette Config:
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        surface: '#101412',
        'surface-dim': '#101412',
        'surface-bright': '#363a38',
        'surface-container': '#1d201e',
        'surface-container-high': '#272b29',
        'surface-container-highest': '#323633',
        primary: '#fbfffa', // Primary text
        'primary-container': '#aaf0d1', // Mint Green accent
        secondary: '#ffb2bc', // Rose Gold accent
        'secondary-container': '#733641',
        tertiary: '#fffeff',
        background: '#101412',
      }
    }
  }
}
```

### Elevation & Layering Styles:
- **Glassmorphic Cards**: `bg-surface-container/70 backdrop-blur-xl border border-primary/10 rounded-lg shadow-lg`
- **Soft Glows**:
  - Mint glow: `shadow-[0_0_15px_rgba(170,240,209,0.15)]`
  - Rose Gold glow: `shadow-[0_0_15px_rgba(255,178,188,0.15)]`

### Shapes:
- Buttons & input elements: `rounded-md` (`0.5rem` / `8px`)
- Layout panels and modals: `rounded-xl` (`1rem` / `16px`)
