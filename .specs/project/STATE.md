# State

**Last Updated**: 2026-05-28T01:10:00Z  
**Current Work**: Milestone 1 - Specifications Setup  

---

## Recent Decisions

### AD-001: Technical Stack Foundation (2026-05-28)
- **Decision**: Adopt React + TS + Vite + Tailwind CSS v3 as the core frontend stack.
- **Reason**: Perfect match for local development, high responsiveness, and easy migration of HTML components from Stitch templates.
- **Trade-off**: Requires manual setup of Tailwind CSS instead of CDN to compile custom theme tokens natively.
- **Impact**: Provides high-performance component compilation and absolute visual parity with Stitch.

### AD-002: Safe Codebase Bootstrapping (2026-05-28)
- **Decision**: Initialize Vite in a temporary folder `temp-init` and move files manually to the root workspace.
- **Reason**: Prevents Vite's empty-directory check from wiping existing skill folders (.cursor, .gemini, stitch-import, etc.).
- **Trade-off**: Slightly higher manual folder shuffling.
- **Impact**: Zero risk of losing previously configured templates or agents skills.

---

## Active Blockers
*None currently.*

---

## Lessons Learned
*None yet.*

---

## Quick Tasks Completed
*None yet.*

---

## Deferred Ideas
- [ ] Connect a live YouTube playlist feed in a future phase.
- [ ] Add touch controls for mobile players in the Rhythm Game.

---

## Todos
- [ ] Bootstrap the React codebase inside `temp-init`
- [ ] Setup Tailwind CSS config tokens
