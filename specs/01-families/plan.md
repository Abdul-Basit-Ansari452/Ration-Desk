# Plan: Families

- Spec: specs/01-families/spec.md

> A plan says HOW. Do not add new rules here. If a rule is missing, add it to the spec first.

## 1. Approach
- Implement Feature 1 (R1-R10) inside `lib/ration-desk.ts` only, keeping the existing exported names, inputs, and outputs unchanged.
- Build `maskCnic` and `createRationDesk` so each desk holds its own in-memory family records (no globals, no UI/storage side effects) and can return saved data later through `getData`.
- In `registerFamily`, validate inputs in a clear order, trim the name before checking, reject invalid input with a field-specific error, check CNIC duplicates by numeric identity, compute eligibility by exact `income / members`, then save and return status.
- Write Vitest tests first (one test per acceptance criterion) for the rule behavior through the public contract (`maskCnic`, `createRationDesk`, `registerFamily`, `getFamily`).

## 2. Files
| File | New or changed | What it does |
|---|---|---|
| `lib/ration-desk.ts` | Changed | Implements Feature 1 business rules: CNIC masking, family validation, duplicate check, eligibility, and desk state for families. |
| `tests/families.test.ts` | New | Vitest tests for R1-R10; each test name starts with its acceptance criterion ID. |
| `specs/01-families/spec.md` | Already filled | Source of rules and acceptance criteria (no new rules added here). |
| `specs/01-families/tasks.md` | Changed | Task checklist for test-first implementation of Feature 1. |

## 3. Data
<!-- What do we store? Show its shape with one example. -->
Feature 1 stores registered families inside a desk instance. Each desk keeps its own data (no shared global state). The saved family record keeps the original input fields plus the computed status.

Example shape (conceptual):

```ts
{
  families: [
    {
      name: "Fatima Bibi",
      cnic: "42101-1234567-1",
      phone: "03001234567",
      area: "Lyari",
      members: 4,
      income: 32000,
      status: "eligible"
    }
  ]
}
```

Notes:
- `getFamily(cnic)` returns the stored `Family` or `undefined`.
- `registerFamily` returns `{ ok: true, status }` on success or `{ ok: false, error }` on failure.
- Full CNIC is stored for identity/duplicate checks, but UI display must use `maskCnic` (R9).

## 4. Functions
| Function | Input | Output | Rules |
|---|---|---|---|
| `maskCnic` | `cnic: string` | Masked CNIC string (e.g. `42101-*******-1`) | R9 |
| `createRationDesk` | optional `saved?: DeskData` | `RationDesk` instance with its own state | Feature 1 uses it to create isolated desk state; supports continuing from saved data shape used by desk |
| `registerFamily` (returned by desk) | `FamilyInput` (`name`, `cnic`, `phone`, `area`, `members`, `income`) | `Result<{ status: Status }>` | R1-R8, R10 (validate, no-save on invalid, duplicate check, eligibility status) |
| `getFamily` (returned by desk) | `cnic: string` | `Family | undefined` | Supports R7/R8 verification by returning saved family record including status |
| `getData` (returned by desk) | none | `DeskData` | Returns current desk data for later restore (keeps Feature 1 families) |

## 5. Screens
<!-- What does the user see and click? -->
Feature 1 plan covers business rules first (no UI code in this step). When the Families screen is built later:
- Volunteer sees a registration form with fields: head of family name, CNIC, phone, area, members, monthly income.
- Volunteer clicks a "Register family" action.
- On success, the app shows the saved family status (`eligible`, `review`, or `not eligible`) and shows CNIC only in masked form.
- On failure, the app shows a clear message naming the field to correct and keeps existing saved records unchanged.

## 6. Test plan
| Test name | Checks criterion | Test file |
|---|---|---|
| `R1-a: accepts a valid family registration with a normal name` | R1-a | `tests/families.test.ts` |
| `R1-b: rejects empty name and saves nothing` | R1-b | `tests/families.test.ts` |
| `R1-c: rejects spaces-only name and saves nothing` | R1-c | `tests/families.test.ts` |
| `R2-a: accepts CNIC in 42101-1234567-1 format` | R2-a | `tests/families.test.ts` |
| `R2-b: rejects CNIC missing dashes` | R2-b | `tests/families.test.ts` |
| `R2-c: rejects CNIC with wrong grouping` | R2-c | `tests/families.test.ts` |
| `R3-a: accepts 11-digit phone starting with 03` | R3-a | `tests/families.test.ts` |
| `R3-b: rejects 11-digit phone not starting with 03` | R3-b | `tests/families.test.ts` |
| `R3-c: rejects phone with 10 digits (just below limit)` | R3-c | `tests/families.test.ts` |
| `R3-d: rejects phone with 12 digits (just above limit)` | R3-d | `tests/families.test.ts` |
| `R4-a: accepts an allowed area` | R4-a | `tests/families.test.ts` |
| `R4-b: rejects area outside allowed list` | R4-b | `tests/families.test.ts` |
| `R5-a: accepts members at lower limit (1)` | R5-a | `tests/families.test.ts` |
| `R5-b: rejects members just below lower limit (0)` | R5-b | `tests/families.test.ts` |
| `R5-c: accepts members at upper limit (20)` | R5-c | `tests/families.test.ts` |
| `R5-d: rejects members just above upper limit (21)` | R5-d | `tests/families.test.ts` |
| `R6-a: accepts income at lower limit (0)` | R6-a | `tests/families.test.ts` |
| `R6-b: rejects negative income (-1)` | R6-b | `tests/families.test.ts` |
| `R6-c: accepts income just above invalid boundary (1)` | R6-c | `tests/families.test.ts` |
| `R7-a: rejects duplicate CNIC registration` | R7-a | `tests/families.test.ts` |
| `R7-b: accepts a different CNIC when one family already exists` | R7-b | `tests/families.test.ts` |
| `R7-c: treats same CNIC digits as duplicate identity` | R7-c | `tests/families.test.ts` |
| `R8-a: marks exactly 8000 per person as eligible` | R8-a | `tests/families.test.ts` |
| `R8-b: marks just below 8000 per person as eligible` | R8-b | `tests/families.test.ts` |
| `R8-c: marks just above 8000 per person as review` | R8-c | `tests/families.test.ts` |
| `R8-d: marks exactly 12000 per person as review` | R8-d | `tests/families.test.ts` |
| `R8-e: marks just below 12000 per person as review` | R8-e | `tests/families.test.ts` |
| `R8-f: marks just above 12000 per person as not eligible` | R8-f | `tests/families.test.ts` |
| `R9-a: masks CNIC 42101-1234567-1 on display` | R9-a | `tests/families.test.ts` |
| `R9-b: masks CNIC 35202-7654321-9 on display` | R9-b | `tests/families.test.ts` |
| `R10-a: invalid phone returns clear phone-field error and saves nothing` | R10-a | `tests/families.test.ts` |
| `R10-b: invalid members returns clear members-field error and saves nothing` | R10-b | `tests/families.test.ts` |

## 7. Risks
- Risk: duplicate-check logic could accidentally compare the wrong thing or block valid CNICs. Notice by R7 tests (same CNIC refused, different CNIC accepted, digit-identity case covered).
- Risk: eligibility boundary math is off by one decimal comparison. Notice by R8 boundary tests at exactly/below/above 8000 and 12000.
- Risk: invalid input partially saves a family. Notice by R1/R5/R6/R10 tests asserting failure result and `getFamily`/record count unchanged.
- Risk: CNIC leaks in UI/logging later. Notice by keeping `maskCnic` as the only display formatter and covering R9 tests; UI review must use masked value.
- Risk: accidental global/shared state between desks. Notice by creating two desks in tests where needed and confirming independent behavior.
