# Instructions for this project

Elation is an educational project developed gradually by a beginner-to-intermediate developer.

The current project combines a working legacy Vanilla JavaScript creator flow with a gradual TypeScript and React foundation. The long-term goal is to evolve Elation into a full fantasy RPG, but future systems and migrations must not be implemented prematurely.

Keep changes focused, minimal, safe, and easy to understand.

## Before making changes

- Always analyze the existing code and architecture before making changes.
- Before changing multiple files, determine which files actually need to be changed.
- When fixing a bug, identify and fix the root cause rather than masking the symptom.
- If a change could affect existing functionality, explain the risk before making the change.
- Prefer small, independently verifiable changes over large combined changes.
- Do not start implementing a future phase unless it is explicitly requested.

## Preserve the existing project

- Do not rewrite Elation from scratch.
- Do not replace the existing architecture merely because another approach seems more modern or technically cleaner.
- Preserve working classes, modules, logic, and functionality unless a change is explicitly required.
- Make the minimum changes necessary for the current task.
- Do not delete or rewrite existing files unless there is a concrete reason.
- Treat `src/main.tsx` as the current application entry module because `index.html` loads it directly.
- Treat `src/ts/basic.js` as the legacy creator bootstrap module, imported temporarily by `main.tsx`.
- Do not bypass or duplicate the application bootstrap between `main.tsx` and `basic.js`.

## Current technology

The current project uses:

- HTML5
- CSS3
- Bootstrap 5 / Bootstrap Icons via CDN
- Vanilla JavaScript
- TypeScript
- React
- ES Modules
- DOM APIs
- Event Listeners
- Classes / OOP
- Composition
- localStorage
- Vite
- Git / GitHub

Existing domain classes include:

- `Character`
- `Weapon`
- `Armor`
- `Pet`

Preserve these concepts and their responsibilities unless the current task explicitly requires architectural changes.

## Implementation principles

- Do not add libraries unless they are necessary for the current task.
- Do not introduce complex design patterns without a real need.
- Prefer the simplest solution that correctly solves the problem.
- Do not create abstractions only for the sake of abstraction.
- Do not implement future RPG systems early.
- Do not build large systems when a small foundation is sufficient.
- Keep code understandable to a beginner-to-intermediate developer.
- Avoid unnecessary refactoring while implementing a feature or fixing a bug.
- Do not combine a risky technical migration with a major gameplay or UI feature unless explicitly requested.

## Data and persistence

- Do not change the existing `localStorage` format unless the current task requires it.
- Preserve compatibility with existing saved character data whenever reasonably possible.
- Before changing persisted data structures, analyze how data is currently serialized and loaded.
- Do not assume that objects loaded from `localStorage` are class instances after `JSON.parse`.
- If persistence logic is changed, keep serialization and deserialization behavior explicit and understandable.
- Do not silently introduce a new persistence format without explaining the migration or compatibility implications.

## Validation and user input

- Validation must genuinely prevent progression when required input is invalid.
- Do not rely only on visual validation.
- User-provided values must be handled safely.
- Do not introduce unsafe HTML rendering when `textContent` or DOM APIs can be used.
- When fixing security issues, preserve the existing UI and behavior as much as possible.

## State and responsibilities

- Keep game/domain logic separate from UI logic when making new changes.
- Do not move logic between modules without a concrete reason.
- Avoid increasing the responsibilities of existing modules unnecessarily.
- If an existing module already has too many responsibilities, prefer gradual separation rather than a complete rewrite.
- Storage, rendering, state management, and domain logic should be separated gradually when there is a practical need.

## Skills

Installed skills are supporting tools for Codex and should be used only when relevant to the current task.

Currently installed project skills include:

- `frontend-design` — UI and visual design tasks.
- `diagnosing-bugs` — systematic debugging and root-cause analysis.
- `improve-codebase-architecture` — architecture analysis and gradual improvement.

`find-skills` is available as a general skill for discovering additional skills.

Important rules:

- Do not apply a skill mechanically when it is not relevant to the current task.
- Skills are not a reason to rewrite the project.
- Skills are not a reason to introduce unnecessary dependencies or abstractions.
- Skills are not a reason to start a future migration or feature.
- The project's explicit instructions, current architecture, educational goals, and the user's task take priority over generic skill recommendations.
- Do not use a skill as justification for implementing future features, performing large refactors, or changing the architecture without explicit instruction.
- Before using a skill that recommends significant architectural or dependency changes, verify that those changes are actually required for the current task.

## Future TypeScript migration

The project is planned to migrate gradually from JavaScript to TypeScript.

Expected direction:

1. Audit the current project.
2. Stabilize important existing JavaScript issues.
3. Define a minimal and practical data contract.
4. Gradually migrate domain classes to TypeScript.
5. Migrate data and utility modules where appropriate.
6. Separate persistence/storage logic when needed.
7. Gradually migrate the UI architecture toward React.
8. Stabilize the TypeScript/React architecture.
9. Only then continue implementing larger Elation 1.0 gameplay/creator systems.

Important rules:

- Do not start the TypeScript migration unless explicitly requested.
- Do not rename every `.js` file to `.ts` automatically.
- Do not blindly migrate UI files such as `render.js` or `basic.js` one-to-one if their responsibilities need to be reorganized during the React migration.
- Preserve existing game/domain logic during technical migrations.
- Technical migration and new gameplay features should normally be handled as separate tasks.
- Do not add React, TypeScript, Redux, Zustand, or other architectural dependencies unless the current task explicitly requires them.
- Do not introduce a state-management library unless the project actually demonstrates a need for one.

## Future React migration

React is the current incremental UI migration foundation; the legacy DOM creator remains active until each UI boundary is replaced.

When React migration is explicitly requested:

- Preserve existing functionality during the migration.
- Move UI responsibilities gradually into React components.
- Keep RPG/game logic outside React components where practical.
- Do not rewrite the entire application in one step.
- Prefer React state and `useReducer` initially when local application state becomes complex.
- Do not introduce Redux, Zustand, or another state library without a demonstrated need.
- Continue evolving the existing `main.tsx` / `App.tsx` architecture gradually.
- Remove the old DOM-based architecture only after the React implementation has taken over the relevant functionality.

## Future RPG development

Elation has a long-term roadmap through Elation 5.0.

The roadmap is a direction, not a requirement to implement everything immediately.

Current priority:

- Elation 1.0
- Character Creator / Foundation
- technical stabilization
- courses remain the primary learning priority

Planned Elation 1.0 creation flow:

`Race → Class → Appearance → Weapon → Armor → Pet → Finish`

Planned races:

- Human
- Elf
- Dwarf
- Orc
- Ogre

Planned classes:

- Warrior
- Mage
- Archer
- Assassin

Future systems include stats, buffs/debuffs, rarity, D20, appearance, materials, equipment effects, localization, themes, authentication, backend infrastructure, and other RPG systems.

Do not implement these systems merely because they exist in the roadmap.

Implement only the part explicitly requested for the current task.

## Roadmap boundaries

- Elation 1.0 — Character Creator / Foundation
- Elation 2.0 — Playable RPG Prototype
- Elation 3.0 — World & Story
- Elation 4.0 — Living World
- Elation 5.0 — Desktop & Steam

There is no separate Elation 6.0.

Features belonging to later versions must not be implemented early unless explicitly requested.

## Security

- Never expose API keys, tokens, passwords, or other secrets in frontend code.
- Do not put backend credentials into `localStorage`.
- Treat user input and persisted data as untrusted.
- Prefer safe DOM APIs over unsafe HTML interpolation.
- Do not weaken existing security controls to simplify implementation.

## Dependencies

Before adding a dependency:

1. Check whether the task can be solved with the existing stack.
2. Determine whether the dependency provides a meaningful benefit.
3. Consider its impact on project complexity and future migration.
4. Add it only when the benefit justifies the additional complexity.

Do not add dependencies simply because they are popular or because they are common in React/TypeScript projects.

## Working style

- Work incrementally.
- Make one logical change at a time.
- After each significant change, verify that the existing functionality still works.
- Prefer changes that are easy to review and revert.
- When a task is large, split it into smaller implementation phases.
- Before starting the next phase, verify that the previous phase is working.

When uncertain between a small safe change and a large architectural change, prefer the small safe change unless the larger change is explicitly required.
