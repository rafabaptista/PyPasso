---
name: enforce-unit-tests
description: Mandatory project skill that must be applied to every code change in this repository. Ensures that every new feature, bug fix, refactor, engine rule, curriculum update, or server helper is covered by passing Vitest unit tests before completing any task.
---

# Enforce Unit Test Coverage

Apply this skill on **every code change** made inside this project. No code change is considered complete until unit tests covering the change are written or updated and the full verification suite passes.

## 1. Core Mandate

- **Every code change must be covered by unit tests.**
- **Bug fixes** must include a regression test that reproduces the bug and verifies the fix.
- **New features or rules** must include tests for happy paths, boundary/edge cases, and invalid or error inputs.
- **Refactors** must preserve existing tests and add tests for any newly extracted functions, classes, or modules.
- **Pure logic extraction:** Whenever adding non-trivial logic to React UI components (`src/components/**`) or Express endpoints (`server.ts`), extract pure logic (validators, formatters, state reducers, parsers, prompt builders) into a dedicated module under `src/engine/`, `src/data/`, or `serverHelpers.ts` so it can be directly unit-tested.

## 2. Module-to-Test Mapping

All unit tests live in `src/__tests__/*.test.ts` and run with Vitest (`npm test`).

| Source Module | Required Test File |
| --- | --- |
| `src/engine/errorTranslator.ts` | `src/__tests__/errorTranslator.test.ts` |
| `src/engine/pythonicCoach.ts` | `src/__tests__/pythonicCoach.test.ts` |
| `src/engine/fallbackPython.ts` | `src/__tests__/fallbackPython.test.ts` |
| `src/engine/pythonRuntime.ts` | `src/__tests__/pythonRuntime.test.ts` |
| `src/data/curriculum.ts` | `src/__tests__/curriculum.test.ts` |
| `src/data/lessonDeepDives.ts` | `src/__tests__/curriculum.test.ts` |
| `server.ts` / `serverHelpers.ts` | `src/__tests__/serverHelpers.test.ts` |
| Any new module `src/<dir>/<name>.ts` | `src/__tests__/<name>.test.ts` |

## 3. Required Workflow for Every Code Change

Follow these steps in order whenever modifying code:

1. **Identify affected modules:** List every source file you added or modified.
2. **Write or update unit tests:**
   - Locate the matching `src/__tests__/<name>.test.ts` file (or create one for new modules).
   - Explicitly import test utilities: `import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';`.
   - Test both normal behavior and failure/edge cases (empty inputs, malformed values, boundary caps, error translation, fallback paths).
   - Isolate global mocks (`vi.stubGlobal`, `vi.spyOn`) and clean them up in `afterEach` (`vi.restoreAllMocks()`, `vi.unstubAllGlobals()`).
   - Never leave `.only`, `.skip`, or `todo` tests in committed test files.
3. **Run the skill audit and full test suite:**
   ```bash
   npm run test:check
   ```
   (This runs `node skills/enforce-unit-tests/scripts/check-test-coverage.mjs` followed by `vitest run`.)
   Fix any missing test files, forbidden `.only`/`.skip` markers, or failing assertions until exit code `0`.
4. **Verify types and production build:**
   ```bash
   npm run lint && npm run build
   ```
   Confirm zero TypeScript errors and a clean Vite build.

## 4. Exceptions

Only pure visual/static edits with zero behavioral logic (such as copy tweaks, CSS/Tailwind styling, or documentation updates like `README.md`) are exempt from adding new test cases — even then, run `npm test` to guarantee no regressions were introduced.
