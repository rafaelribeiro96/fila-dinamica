# Feature Specification: Core Waitroom Experience

This specification details all traceable requirements and behaviors for the immersive ticket waitroom.

---

## 1. Gateway & Catalog Discovery

### `[REQ-GATEWAY-001]`: Concert Showcase Catalog
- **Description**: The landing page displays a premium grid of upcoming concerts.
- **Data Attributes**: Show title (e.g. "Aether - Echoes World Tour"), price (e.g. "R$ 450,00"), location, date, and a simulated active capacity status.
- **Interactions**:
  - Filter concert cards using an elegant search input.
  - "Join Queue" button on each card triggers the state transition.

### `[REQ-GATEWAY-002]`: State Transitions
- **Description**: Clicking "Join Queue" sets the selected show context and immediately transitions the screen state from "Catalog" to "Immersive waiting room".

---

## 2. Dynamic Animated Queue

### `[REQ-QUEUE-001]`: Positional Intelligence
- **Description**: Real-time display of the user's place:
  - **Sua Posição**: Starts at `312 of 5000`.
  - **Tempo Estimado**: Starts at `8 min`.
- **Decrement logic**: Every 10 seconds, the place decrements by a random value (e.g., between 5 and 15). The wait time adjusts dynamically.
- **Goal Completion**: When the position reaches `1`, the "Comprar Ingressos" button becomes fully active and glowing, transitioning the user to the checkout simulated state on click.

### `[REQ-QUEUE-002]`: Animated Avatars
- **Description**: A horizontal/grid moving queue of minimalist 3D styled SVG avatars.
- **Animations**: Avatars smoothly move (walking or bobbing) to simulate a "live" waiting room.
- **User Avatar**: Highlighted in bright Mint Green, with a prominent pulsing tag: "Você".
- **Interactive Tooltips**: Hovering over any avatar displays its exact position (e.g., "Posição: 284").

---

## 3. Integrated Media Hub

### `[REQ-MEDIA-001]`: Spotify-Style Music Widget
- **Description**: Displays a stylized Spotify player featuring a curated playlist for the artist (Aether).
- **Controls**: Play/Pause button, Next track, Previous track, and a moving timeline progress bar.
- **Functionality**:
  - Clicking Play/Pause toggles the audio track timeline progress.
  - Clicking the artist "Aether" opens a fictional immersive artist overlay.

### `[REQ-MEDIA-002]`: YouTube Video Feed
- **Description**: Embeds an active live performance YouTube video inside a customized container.
- **Controls**: Includes play, pause, and mute buttons that simulate active media overlay options.

---

## 4. Mode Game: Keyboard Rhythm Game

### `[REQ-GAME-001]`: 3-Lane Rhythm Track
- **Description**: A vertical track containing three lanes (left, center, right) where rhythmic elements (notes) fall downwards.

### `[REQ-GAME-002]`: Keyboard Collision Logic
- **Description**: Users trigger actions by pressing keyboard keys `A` (Left lane), `S` (Center lane), and `D` (Right lane).
- **Hits**: Pressing the correct key when a note is inside the glowing hit-zone triggers a Rose Gold particle burst and increments points.
- **Misses**: Pressing keys at the wrong time or missing a note breaks the current active combo.

### `[REQ-GAME-003]`: Score & High Scores Board
- **Description**: Track active user score and combo multiplier. Includes a local high score leaderboard (Stitch Community) that updates with the user's name if they beat a high score.

---

## 5. Responsive Grid & Aesthetics

### `[REQ-STYLE-001]`: Grid Parity
- **Desktop**: 3-column fixed-fluid-fixed layout (Widths: Left Column `320px` [Game], Center [Queue], Right Column `380px` [Media]).
- **Mobile**: Collapses smoothly into a single vertical stack, ordered by priority (Positional status card → Avatar queue → Media Hub → Rhythm Game).
- **Aesthetic**: Ultra-Dark theme (#101412), glassmorphism frosted glass card backdrops, subtle linear borders, and glowing Mint Green / Rose Gold highlights.
