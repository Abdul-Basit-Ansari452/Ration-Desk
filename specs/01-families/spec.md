# Spec: Families

- Feature: 01 Families
- Status: Draft
<!-- Draft = being written. Checked = you checked it against the brief. Done = merged. -->

> A spec says WHAT and WHY. Do not write code, file names or libraries here.

## 1. Goal
The welfare desk in Karachi needs to register families who ask for ration and decide fairly whether they can receive it. Volunteers need clear rules for valid family records, duplicate prevention, and eligibility so they do not save bad data or give ration to the wrong family.

## 2. User stories
- As a volunteer, I want to register a family with their details, so that the desk has a clear record for ration decisions.
- As a volunteer, I want the app to calculate eligibility from income and family size, so that I can follow the desk's rules consistently.
- As a volunteer, I want clear error messages when something is wrong, so that I can correct the right field without saving bad data.
- As a supervisor, I want families marked for review when they are near the limit, so that I can check borderline cases before ration is given.

## 3. Rules
- R1: The head of family's name is required. Leading/trailing spaces are trimmed before checking. A blank or spaces-only name is not accepted.
- R2: CNIC must match the format `42101-1234567-1` (5 digits, a dash, 7 digits, a dash, 1 digit).
- R3: Phone number must be exactly 11 digits and must start with `03` (for example `03001234567`).
- R4: Area must be one of: Naya Nazimabad, Orangi, Korangi, Lyari, Malir.
- R5: Family members must be a whole number from 1 to 20.
- R6: Monthly income of the whole family must be a whole number of rupees. `0` is allowed; negative values (for example `-1`) are not allowed.
- R7: The same CNIC cannot be registered twice. Duplicate checking compares the CNIC's digits (the numeric identity), so the same person cannot be registered again under the same CNIC.
- R8: Eligibility is decided by income per person (`monthly income / family members`, exact division):
  - up to Rs 8,000 per person (including exactly Rs 8,000): **eligible**
  - more than Rs 8,000 and up to Rs 12,000 per person (including exactly Rs 12,000): **review** (supervisor must check; no ration yet)
  - more than Rs 12,000 per person: **not eligible**
- R9: The full CNIC must never be shown on screen. It must be shown masked as `42101-*******-1`.
- R10: If any input is invalid, save nothing and show a clear message that identifies the input field that needs correction.

## 4. Acceptance criteria

### R1 - Head of family name required
- R1-a: Given name is `Fatima Bibi`, CNIC is `42101-1234567-1`, phone is `03001234567`, area is `Lyari`, members is `4`, and income is `32000`, when the volunteer registers the family, then the family is saved.
- R1-b: Given name is empty (`""`) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the name field and nothing is saved.
- R1-c: Given name contains only spaces (`"   "`) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the name field and nothing is saved.

### R2 - CNIC format
- R2-a: Given CNIC is `42101-1234567-1` and all other fields are valid, when the volunteer registers the family, then the CNIC is accepted.
- R2-b: Given CNIC is `4210112345671` (missing dashes) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the CNIC field and nothing is saved.
- R2-c: Given CNIC is `4210-1234567-1` (wrong grouping) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the CNIC field and nothing is saved.

### R3 - Phone format
- R3-a: Given phone is `03001234567` (11 digits, starts with `03`) and all other fields are valid, when the volunteer registers the family, then the phone is accepted.
- R3-b: Given phone is `04101234567` (11 digits, but does not start with `03`) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the phone field and nothing is saved.
- R3-c: Given phone is `0300123456` (10 digits, just below 11) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the phone field and nothing is saved.
- R3-d: Given phone is `030012345678` (12 digits, just above 11) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the phone field and nothing is saved.

### R4 - Area must be allowed
- R4-a: Given area is `Korangi` (one of the allowed areas) and all other fields are valid, when the volunteer registers the family, then the area is accepted.
- R4-b: Given area is `Saddar` (not in the allowed list) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the area field and nothing is saved.

### R5 - Family members limits (1 to 20)
- R5-a: Given members is `1` (at lower limit) and all other fields are valid, when the volunteer registers the family, then it is accepted.
- R5-b: Given members is `0` (just below lower limit) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the members field and nothing is saved.
- R5-c: Given members is `20` (at upper limit) and all other fields are valid, when the volunteer registers the family, then it is accepted.
- R5-d: Given members is `21` (just above upper limit) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the members field and nothing is saved.

### R6 - Monthly income (whole number, 0 allowed)
- R6-a: Given income is `0` (at lower limit, allowed) and all other fields are valid, when the volunteer registers the family, then it is accepted.
- R6-b: Given income is `-1` (just below lower limit) and all other fields are valid, when the volunteer registers the family, then it is refused with a clear message about the income field and nothing is saved.
- R6-c: Given income is `1` (just above lower invalid boundary) and all other fields are valid, when the volunteer registers the family, then it is accepted.

### R7 - Duplicate CNIC not allowed
- R7-a: Given a family with CNIC `42101-1234567-1` is already registered, when the volunteer registers another family with the same CNIC `42101-1234567-1`, then it is refused with a clear message about the CNIC field and nothing is saved.
- R7-b: Given a family with CNIC `42101-1234567-1` is already registered, when the volunteer registers a different family with CNIC `42101-7654321-1` and all other fields are valid, then it is accepted.
- R7-c: Given a family with CNIC `42101-1234567-1` is already registered, when the volunteer tries to register another family using the same CNIC digits in the same format (`42101-1234567-1`), then it is treated as the same CNIC and refused with a clear CNIC-field message and nothing is saved.

### R8 - Eligibility by income per person
- R8-a: Given members is `4` and income is `32000` (income per person is exactly `8000`), when the volunteer registers the family, then status is **eligible**.
- R8-b: Given members is `4` and income is `31999` (income per person is `7999.75`, just below `8000`), when the volunteer registers the family, then status is **eligible**.
- R8-c: Given members is `4` and income is `32001` (income per person is `8000.25`, just above `8000`), when the volunteer registers the family, then status is **review**.
- R8-d: Given members is `4` and income is `48000` (income per person is exactly `12000`), when the volunteer registers the family, then status is **review**.
- R8-e: Given members is `4` and income is `47999` (income per person is `11999.75`, just below `12000`), when the volunteer registers the family, then status is **review**.
- R8-f: Given members is `4` and income is `48001` (income per person is `12000.25`, just above `12000`), when the volunteer registers the family, then status is **not eligible**.

### R9 - CNIC masking
- R9-a: Given a family is registered with CNIC `42101-1234567-1`, when the family is shown on screen, then the CNIC is displayed as `42101-*******-1` and the full CNIC is not shown.
- R9-b: Given a family is registered with CNIC `35202-7654321-9`, when the family is shown on screen, then the CNIC is displayed as `35202-*******-9`.

### R10 - Invalid input handling
- R10-a: Given the volunteer enters phone `04101234567` (invalid for this desk rule) while other fields are valid, when they try to register the family, then no family is saved and a clear message tells them the phone field needs correction.
- R10-b: Given the volunteer enters members `21` (invalid) while other fields are valid, when they try to register the family, then no family is saved and a clear message tells them the members field needs correction.

## 5. Edge cases
- Name with leading/trailing spaces: trim spaces before validation; if nothing remains, refuse as invalid name.
- Members is not a whole number (for example `2.5`): refuse with a clear members-field message.
- Income is not a whole number (for example `1000.5`): refuse with a clear income-field message.
- CNIC is in wrong format but digits look similar (for example missing dashes): refuse by R2 format rule.
- A registration fails validation: no existing family records are changed and the invalid family is not added.
- Income per person is a decimal (for example `32001 / 4 = 8000.25`): use the exact calculated value for the R8 comparison.

## 6. Not included
- Editing or deleting registered families.
- SMS or WhatsApp messages.
- Printing.
- Registering or managing ration stock, distribution, or monthly reports (later features).

## 7. Questions and client answers
| Question | Client's answer |
|---|---|
| R1: Is a blank/whitespace-only head-of-family name invalid? | Yes (meeting, confirmed). |
| R1: Should leading/trailing spaces be trimmed before checking name? | Yes (confirmed). |
| R5: What is the allowed members range? | Only 1 to 20 (meeting, confirmed). |
| R6: Is monthly income of 0 allowed? | 0 is allowed (meeting, confirmed). |
| R6: Can monthly income be negative (for example -1)? | No, -1 cannot be allowed in input field (meeting, confirmed). |
| R7: How is "same CNIC" checked? | Compare CNIC digits / numeric identity ("only numbers", meeting; confirmed). |
| R8: Is exactly Rs 8,000 per person eligible? | Yes, exactly 8000 is eligible (meeting, confirmed). |
| R8: Is exactly Rs 12,000 per person review (not not-eligible)? | Yes, up to 12000 is review (confirmed). |
| R8: Is per-person income calculated as exact division (`income / members`, decimals possible)? | Yes, exact division (confirmed). |
| R10: What should the error message contain? | Clear message that identifies the correction/input field (meeting; confirmed). |

## 8. Change log
- v1 (2026-12-14): first draft for Feature 1 (Families, R1-R10) based on client brief and meeting answers.
- v1.1 (2026-12-14): confirmed ambiguous meeting points (name trimming, R7 digit comparison, R8 exact division/12000 boundary, R10 field-specific message).
