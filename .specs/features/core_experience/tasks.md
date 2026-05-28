# Tasks: Core Waitroom Experience

This checklist outlines the atomic tasks for developing and verifying the LuminalQueue web application.

---

## 1. Setup & Environment Configurations

### Task `[T-SETUP-001]`: React + TS safe bootstrapping
- **Action**: Create Vite skeleton in `temp-init` and copy files into root workspace.
- **Done when**: `package.json`, `tsconfig.json`, and `vite.config.ts` are initialized in the root directory without overwriting `.gemini` or `.cursor`.

### Task `[T-SETUP-002]`: Tailwind CSS configurations
- **Action**: Install Tailwind CSS, PostCSS, Autoprefixer, and configure `tailwind.config.js` with Luminal Queue color tokens.
- **Done when**: Tailwind builds successfully, and standard styles compile.

---

## 2. Global State & App Shell

### Task `[T-SHELL-001]`: Global State (`QueueContext`)
- **Action**: Create context state, actions to transition screens (`catalog` -> `queue` -> `checkout`), and the periodic `10s` queue timer decrementing position.
- **Done when**: Context provider wraps the application and state variables are available.

### Task `[T-SHELL-002]`: Grid Layout & Navigation
- **Action**: Build `Layout.tsx` and top bar navbar. Configure the 3-column modular layout on desktop and single vertical stack on mobile.
- **Done when**: Page renders correctly in simulated responsive layouts.

---

## 3. Modular Components

### Task `[T-COMP-001]`: Concert Showcase Catalog (`ShowCatalog`)
- **Action**: Build the show grid cards, artist filter, and wire up the "Join Queue" click handler.
- **Done when**: Cards show prices/dates, and clicking "Join Queue" successfully starts the waiting room.

### Task `[T-COMP-002]`: Animated Queue Grid (`QueueMonitor`)
- **Action**: Render dynamic SVG avatars with bobbing animations. Highlight the user's avatar in Mint Green with tooltip positions.
- **Done when**: Avatars animate, tooltip displays position on hover, and position decrements smoothly.

### Task `[T-COMP-003]`: Spotify Playlist & Video Hub (`MediaHub`)
- **Action**: Build the Spotify-style timeline bar, play/pause song progress triggers, and YouTube iframe player.
- **Done when**: Play/pause toggles the seek bar timeline, and youtube clip renders natively.

### Task `[T-COMP-004]`: Guitar Hero Rhythm Game (`RhythmGame`)
- **Action**: Implement the 3-lane track, keydown triggers (`A`, `S`, `D`), falling notes animation, hit detection timing, and community score scoreboard.
- **Done when**: Notes fall vertically, keypresses register hits/misses, combo streaks update, and leaderboard refreshes with high scores.

---

## 4. Verification & Polish

### Task `[T-VERIFY-001]`: Full Project Build Check
- **Action**: Execute `npm run build` and resolve any compilation or type issues.
- **Done when**: Build succeeds with zero errors.
