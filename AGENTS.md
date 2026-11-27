# Project Engineering Instructions

Follow these instructions on **every prompt that creates or modifies code** in this project. The primary goal is to produce clear, maintainable, human-understandable code.

---

## 1. Clean Architecture & Layer Boundaries

Keep responsibilities separated into clear layers with one-way dependencies (outer layers depend on inner layers, never the reverse):

- **Domain Types (`src/types/`)**: Pure TypeScript interfaces and types representing core domain concepts (lessons, levels, execution results, diagnostics). No React, DOM, or I/O imports.
- **Domain Data (`src/data/`)**: Curriculum definitions, deep-dive content, and pure lookup helpers (`getLessonById`, `getLevelById`, `getLessonDeepDive`). No UI or side effects.
- **Core Logic & Engines (`src/engine/`, `serverHelpers.ts`)**: Pure business rules, static analyzers, error translators, Python runtime adapters, prompt builders, and request sanitizers. Independent of React rendering so every rule is easy to read and unit-test in isolation.
- **UI Presentation (`src/components/`, `src/App.tsx`)**: Focused, composable React components responsible for layout, accessibility, and user interaction. Delegate complex calculations, parsing, validation, or formatting to pure helpers in `src/engine/` or `src/data/`.
- **Infrastructure & Delivery (`server.ts`)**: Thin HTTP/Express route handlers and external API integrations (e.g., Gemini). Parse input, call pure helpers from `serverHelpers.ts`, invoke the external service, and return structured responses.

---

## 2. Clean Code Standards (Human-First Readability)

- **Meaningful names**: Use explicit, intention-revealing names for variables, functions, types, and files. Avoid cryptic abbreviations or single-letter names outside trivial short-lived lambdas.
- **Small, single-responsibility functions**: Each function or component should do one clear job. If a function mixes parsing, validation, and rendering, split it into cohesive helpers.
- **Shallow control flow**: Prefer early returns and guard clauses over deeply nested `if`/`else` blocks.
- **Explicit types & narrow contracts**: Prefer strict TypeScript types over `any`. Keep function signatures and component props minimal and self-documenting.
- **No magic values**: Extract repeated constants, thresholds, regexes, and configuration values into well-named constants.
- **Comments explain *why*, not *what***: Write self-explanatory code first; add concise comments only to clarify non-obvious invariants, edge cases, or domain rationale.
- **No dead code**: Remove unused imports, variables, commented-out blocks, and obsolete helpers when refactoring.

---

## 3. Mandatory Unit Testing Policy

Every code change must also follow the project skill in `skills/enforce-unit-tests/SKILL.md`:

1. Cover every new function, rule, refactor, or bug fix with Vitest unit tests in `src/__tests__/`.
2. Extract non-trivial component or server logic into pure modules so it can be unit-tested cleanly.
3. Before finishing any code change, run:
   ```bash
   npm run test:check && npm run lint && npm run build
   ```
