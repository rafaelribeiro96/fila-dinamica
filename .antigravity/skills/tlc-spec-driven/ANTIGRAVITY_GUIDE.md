# Tech Lead's Club - Spec-Driven Development (Antigravity Edition)

Welcome to the **Antigravity-tuned version** of `tlc-spec-driven` configured for **The Stitch Interactive Queue Experience**! This document outlines how Gemini inside the Antigravity IDE consumes, utilizes, and leverages our design systems and templates to deliver the gamified online queue system.

## 🚀 Active Project: The Stitch Interactive Queue Experience

Our project transforms the frustrating waiting experience for ticket drops into a gamified, interactive experience. The workspace holds all visual identities and complete responsive code templates under the [stitch-import/](file:///c:/Users/rafaelRibeiro/Documents/Pessoal/Trabalho%20Fila%20Animada/stitch-import) directory:

### 1. Requirements & Core Logic
- **Requirements (PRD)**: [Product Requirements](file:///c:/Users/rafaelRibeiro/Documents/Pessoal/Trabalho%20Fila%20Animada/stitch-import/Product%20Requirements) — defines the gateway catalog, dynamic positional queue (with avatars and periodic updates), Spotify-style player, and the Guitar Hero rhythm mini-game (keys A, S, D).
- **Design Tokens (Luminal Queue)**: [DESIGN.md](file:///c:/Users/rafaelRibeiro/Documents/Pessoal/Trabalho%20Fila%20Animada/stitch-import/Fila%20Interativa%20Experiencia/luminal_queue/DESIGN.md) — specifies the `#101412` Ultra-Dark background, `#aaf0d1` Mint Green glows for positive/success indicators, `#ffb2bc` Rose Gold gradients for CTAs/rhythm games, and strict typography rules (Montserrat + Inter).

### 2. High-Fidelity Responsive Templates
All HTML, Tailwind utility, and custom JavaScript interaction code are consolidated in the [!-- Stitch - Event Selection (Deskt.txt](file:///c:/Users/rafaelRibeiro/Documents/Pessoal/Trabalho%20Fila%20Animada/stitch-import/%21--%20Stitch%20-%20Event%20Selection%20%28Deskt.txt) composite template. Gemini references these line blocks exactly:
- **Event Discovery (Desktop)**: `Lines 1 - 330`
- **Event Discovery (Mobile)**: `Lines 332 - 675`
- **Queue Experience (Mobile)**: `Lines 747 - 1049`
- **Queue Experience (Desktop/Core)**: `Lines 1051 - 1529` (contains the animated avatar layout, integrated playlist player, YouTube clips section, and the rhythmic mini-game core).

```mermaid
graph TD
    A[stitch-import / PRD & DESIGN.md] --> B[Antigravity Planning Mode]
    B --> C[Specify: Generate features specs using PRD rules]
    C --> D[Design: Map code using composite lines and tokens]
    D --> E[Execute: Modularize HTML/Tailwind/JS into clean files]
    E --> F[Verify: Automated & manual logic checks]
```

## How Gemini Natively Leverages This Skill

1. **Precision Extraction**: When building features, we read the exact lines from the composite template using `view_file` to preserve class hierarchies, responsive flexboxes, animations, and the rhythm game's timing loop.
2. **Unified Planning System**: We bridge the gap between **Antigravity's Planning Mode** (`implementation_plan.md`, `task.md`, `walkthrough.md`) and the **Spec-Driven workspace artifacts** (`PROJECT.md`, `ROADMAP.md`, `spec.md`, `STATE.md`).

## SDD + Antigravity File Mapping Table

| SDD Artifact | Antigravity Equivalent / Integration | Purpose |
| :--- | :--- | :--- |
| **`PROJECT.md`** | Context Provider | Loaded during the Research phase to align with UFRJ MBA academic goals and the Luminal Queue stack. |
| **`ROADMAP.md`** | Milestone Monitor | Updated automatically when starting or completing features (`PLANNED` -> `IN PROGRESS` -> `COMPLETE`). |
| **`STATE.md`** | Session Memory | Updated after every session to capture decisions (`AD-[NNN]`), blockers (`B-[NNN]`), or learnings (`L-[NNN]`). |
| **`spec.md`** | `implementation_plan.md` | The source of truth for features requirements. The `implementation_plan.md` maps directly to requirements in `spec.md`. |
| **`tasks.md`** | `task.md` | Mirroring tasks for Event Discovery, Queue, Spotify player, and rhythm game. |

## Quick Commands & Triggers

To invoke these capabilities in your prompt, you can use standard triggers like:
- `"Gemini, map the codebase using the spec-driven skill"`
- `"Gemini, initialize project specifications"`
- `"Gemini, specify feature [Feature Name]"`
- `"Gemini, execute tasks for [Feature Name]"`
- `"Gemini, pause work / end session"`
