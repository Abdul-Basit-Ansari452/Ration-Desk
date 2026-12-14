# Tasks: Families

- Plan: specs/01-families/plan.md

> Each task takes 30 minutes or less. Write tests before code. Tick [x] only when the check passes.

- [x] 1 (R9): Write failing tests for `maskCnic` criteria R9-a and R9-b in `tests/families.test.ts` | Files: `tests/01-families.test.ts`, `specs/01-families/spec.md` | Done when: R9-a/R9-b tests exist with exact IDs and fail before implementation.
- [x] 2 (R9): Implement `maskCnic` to return the masked CNIC format | Files: `lib/ration-desk.ts` | Done when: R9-a and R9-b tests pass and full CNIC is not returned by `maskCnic`.
- [x] 3 (R1, R10): Write failing tests for R1-a, R1-b, R1-c (name required, trim/blank handling) including clear name-field error and no-save checks | Files: `tests/01-families.test.ts` | Done when: R1 tests exist with exact IDs and fail for the expected validation behavior.
- [x] 4 (R2, R10): Write failing tests for R2-a, R2-b, R2-c (CNIC format) including clear CNIC-field error and no-save checks | Files: `tests/01-families.test.ts` | Done when: R2 tests exist with exact IDs and fail for invalid/valid CNIC cases.
- [x] 5 (R3, R10): Write failing tests for R3-a, R3-b, R3-c, R3-d (phone starts with 03, length 10/11/12) including clear phone-field error and no-save checks | Files: `tests/01-families.test.ts` | Done when: R3 tests exist with exact IDs and fail for invalid/valid phone cases.
- [x] 6 (R4, R10): Write failing tests for R4-a, R4-b (allowed area only) including clear area-field error and no-save checks | Files: `tests/01-families.test.ts` | Done when: R4 tests exist with exact IDs and fail for invalid/valid area cases.
- [x] 7 (R5, R10): Write failing tests for R5-a, R5-b, R5-c, R5-d (members limits 0/1/20/21) including clear members-field error and no-save checks | Files: `tests/01-families.test.ts` | Done when: R5 tests exist with exact IDs and fail for boundary cases.
- [x] 8 (R6, R10): Write failing tests for R6-a, R6-b, R6-c (income 0/-1/1) including clear income-field error and no-save checks | Files: `tests/01-families.test.ts` | Done when: R6 tests exist with exact IDs and fail for boundary cases.
- [x] 9 (R7, R10): Write failing tests for R7-a, R7-b, R7-c (duplicate CNIC by numeric identity, different CNIC allowed) including no-save checks | Files: `tests/01-families.test.ts` | Done when: R7 tests exist with exact IDs and fail for duplicate/unique cases.
- [x] 10 (R8): Write failing tests for R8-a to R8-f (eligibility boundaries at/below/above 8000 and 12000 using real numbers) | Files: `tests/01-families.test.ts` | Done when: R8 tests exist with exact IDs and fail until eligibility logic is implemented.
- [x] 11 (R1-R6, R10): Implement `createRationDesk` basic family storage and `registerFamily` validation for name/CNIC/phone/area/members/income with clear field-specific errors and no-save on invalid input | Files: `lib/ration-desk.ts` | Done when: R1-R6 and R10-a/R10-b tests pass for validation/no-save behavior.
- [x] 12 (R7, R10): Implement duplicate CNIC detection by numeric identity in `registerFamily` | Files: `lib/ration-desk.ts` | Done when: R7-a, R7-b, and R7-c tests pass and duplicate attempts save nothing.
- [x] 13 (R8): Implement eligibility calculation (`income / members`, exact division) and successful save/lookup in `registerFamily` + `getFamily` | Files: `lib/ration-desk.ts` | Done when: R8-a to R8-f tests pass and `getFamily` returns the saved family with correct status.
- [x] 14 (R1-R10): Refactor/clean up Feature 1 logic for clarity (small helpers, no behavior change, no UI/storage side effects) | Files: `lib/ration-desk.ts`, `tests/families.test.ts` (only if needed for clarity, not weakening) | Done when: code is readable, contract unchanged, and all Feature 1 tests still pass.
- [x] 15 (R1-R10): Run full verification and update spec status after review/merge readiness | Files: `specs/01-families/spec.md` (status update when done), `specs/01-families/tasks.md` | Done when: `npm test` passes, `npm run build` passes, and spec status is set to `Done` only after Feature 1 is complete.

## UI tasks (Feature 1 screen)

> Build the Families screen on top of the existing R1-R10 rules in `lib/ration-desk.ts`. Do not add new business rules; use the spec/plan and confirm unclear UI behavior before coding.

- [x] 16 (R1-R10): Confirm UI scope and create/confirm branch `feature/01-families` before UI changes | Files: git branch only | Done when: working branch is `feature/01-families` (not `main`) and scope is confirmed.
- [x] 17 (R1-R6, R10): Build the registration form UI with fields (head of family name, CNIC, phone, area dropdown with 5 allowed areas, members, monthly income) and a Register button | Files: `app/page.tsx` (or Feature 1 screen component), `app/globals.css` if needed | Done when: form renders all required fields and the 5 areas from the spec/contract are selectable.
- [ ] 18 (R1-R10): Connect Register button to `createRationDesk`/`registerFamily` and show result after submit (status: eligible/review/not eligible) or a clear error message | Files: `app/page.tsx` (or Feature 1 screen component) | Done when: valid submit shows status; invalid submit shows clear field-related error and no bad record is added.
- [ ] 19 (R9): Show a families list with name, masked CNIC, area, members, status (never full CNIC) | Files: `app/page.tsx` (or Feature 1 screen component) | Done when: registered families appear in list and CNIC is displayed masked.
- [ ] 20 (R5, R8): Manually verify boundary cases in the UI (members 1/20 and 0/21; income per person exactly 8000, 8000.33 case like 32001/4, exactly 12000; income 0; members 2.5 rejected; CNIC with spaces rejected; same CNIC twice rejected) | Files: no code change required unless a bug is found | Done when: each case shows the expected status/error and no invalid/duplicate record is saved.
- [ ] 21 (R1-R10): Run `npm test` and `npm run build`, then review changed files for secrets/real data | Files: verification only | Done when: both commands pass and UI shows no full CNIC and no real personal data.