# Project: LuminalQueue (The Stitch Interactive Queue Experience)

**Academic Context**: MBA in Software Engineering - UFRJ  
**Vision**: Transform the traditionally boring and frustrating online ticket waiting room into a high-fidelity, interactive, and gamified fan immersion experience that boosts user retention and brand affinity.

---

## Goals

- **Primary**: Eliminate queue bounce rates by keeping fans actively engaged in a curated ecosystem while they wait for their turn.
- **Secondary**:
  - Provide an elegant, low-latency, responsive web dashboard (Desktop & Mobile parity).
  - Embed rich interactive widgets: show catalog, dynamic avatar queue, active music player, live video feed, and a playable keyboard rhythm game.

---

## Tech Stack

**Core:**
- **Framework**: React (v18+)
- **Build Tool**: Vite (with TypeScript)
- **Styling**: Tailwind CSS (v3)
- **Icons**: Material Symbols Outlined
- **Fonts**: Montserrat (Headers) & Inter (Body/Data)

**Dependencies:**
- `lucide-react` (if additional semantic icons are needed)
- Standard HTML5 native elements (audio, iframe, canvas/svg animations)

---

## Scope

### v1 Includes:
- **Show Catalog Gateway**: Clean concert catalog list where users select an event and click "Join Queue" to begin.
- **Dynamic Positional Queue**: Real-time position count (starts at 312 of 5000) and wait timer (starts at 8 min). Updates automatically every 10 seconds.
- **Intelligent Avatar Grid**: Minimalist SVG avatars moving smoothly. The user's active avatar is highlighted in Mint Green. Hover tooltips reveal exact placement.
- **Integrated Media Hub**: Spotify-style audio player with play/pause/track controls and progress seeking. Custom inline YouTube live concert feed with custom play/mute controls.
- **Rhythm Game ("Mode Game")**: Desktop keyboard rhythm game (keys A, S, D) across 3 vertical falling lanes. Real-time scores, multipliers, Rose Gold glow particles, and leaderboard updates.
- **Academic Header & Footer**: Universal academic navigation and layout wrapping.

### Explicitly Out of Scope:
- FSE real-time multiplayer lobbies (multiplayer features are simulated locally).
- Real payment processing gateway (mock successful checkout upon queue completion).
- Live backend database storage (all state is managed in-memory via React context).

---

## Constraints

- **Theme**: Ultra-Dark (#101412) with glows.
- **Responsive**: Modular 3-column fixed-fluid-fixed layout on desktop, collapsing to a single fluid vertical stack on mobile.
