# AGENTS.md: rules for AI in this project

<!-- HOW TO FILL THIS FILE
Write short, clear rules. AI reads this file before every task.
Replace every "Write here" line. Look at the assignment, Part 6, for examples.
Write rules about HOW to work. Do not write features here: features go in specs. -->

## 1. About the project
- A web app for a welfare desk in Karachi to track eligible families, ration stock, monthly distributions, and monthly reports.
- Volunteers use it to register families, manage stock, give monthly ration slips, and view or export monthly summaries.

## 2. Tech and folders
- Next.js (App Router) with TypeScript. Tests with Vitest.
- `app/`: UI pages and routes only.
- `lib/`: Business rules, eligibility/stock/distribution/report logic, and data/storage helpers only.
- `tests/`: Automated Vitest tests named with acceptance criterion IDs.
- `specs/`: Feature specifications (`spec.md`), implementation plans (`plan.md`), and task checklists (`tasks.md`).

## 3. Commands
- Install: `npm install`
- Run the app: `npm run dev`, then open http://localhost:3000
- Run tests: `npm test`
- Check the build: `npm run build`

## 4. How we work
- Always read `AGENTS.md` and the current feature's `spec.md`, `plan.md`, and `tasks.md` before making changes.
- Work on only one task at a time, then stop and explain how to check it.
- Follow spec-driven order: spec, plan and tasks, failing tests first, then implementation code.
- Ask before changing existing specs or adding scope not asked for by the client.

## 5. Code rules
- Keep functions small, focused, and easy to read with clear names.
- Keep business rules inside `lib/ration-desk.ts` without global state or UI/storage side effects.
- Do not install new packages or modify unrelated files without asking first.

## 6. Testing rules
- Every acceptance criterion in the spec must have a test starting with its ID (for example `R3-a:`).
- Write tests before implementation code and confirm new tests fail before building the feature.
- Never delete, skip (`.skip`), isolate (`.only`), or weaken a test just to make it pass; fix the code or update the spec first.

## 7. Git rules
- Never commit or push directly to `main`; always work on a feature or setup branch and merge via pull request.
- Keep commits small and clear after completing a step or task.
- Do not commit `node_modules`, `.env.local`, or unrequested edits.

## 8. Safety and data
- Use made-up sample data only; never use real CNICs, phone numbers, names, or personal records.
- Never display unmasked CNICs on screen.
- Never commit secrets, API keys, or credentials to Git, and stop to ask if unsure about any command.

## 9. A task is done when
- `npm test` passes with zero failing tests.
- `npm run build` completes without errors.
- The completed task is marked `[x]` in `tasks.md` and changes are reviewed before committing.

## 10. Function names (do not change)
The lead's tests use these. They are written in `lib/ration-desk.ts`.
- Keep every name, input and output in `lib/ration-desk.ts`. Build the insides only.
- `lib/ration-desk.ts` holds the rules only. No React, no localStorage, no database code in it.
- If a change card adds a new input, add it to `lib/ration-desk.ts` and to this list.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
