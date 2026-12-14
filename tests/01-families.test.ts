import { describe, expect, it } from "vitest";
import { createRationDesk, maskCnic } from "@/lib/ration-desk";
import type { FamilyInput } from "@/lib/ration-desk";

const validFamily: FamilyInput = {
  name: "Fatima Bibi",
  cnic: "42101-1234567-1",
  phone: "03001234567",
  area: "Lyari",
  members: 4,
  income: 32000,
};

function makeInput(overrides: Partial<FamilyInput> = {}): FamilyInput {
  return { ...validFamily, ...overrides };
}

function expectFieldError(result: { ok: boolean; error?: string }, field: string) {
  expect(result.ok).toBe(false);
  if (!result.ok) {
    expect((result.error ?? "").toLowerCase()).toContain(field.toLowerCase());
  }
}

describe("Feature 1: Families (R1-R10)", () => {
  it("R1-a: accepts a valid family registration with a normal name", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ name: "Fatima Bibi" }));

    expect(result).toEqual({ ok: true, status: "eligible" });
    expect(desk.getFamily("42101-1234567-1")?.name).toBe("Fatima Bibi");
  });

  it("R1-b: rejects empty name and saves nothing", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ name: "" }));

    expectFieldError(result, "name");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R1-c: rejects spaces-only name and saves nothing", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ name: "   " }));

    expectFieldError(result, "name");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R2-a: accepts CNIC in 42101-1234567-1 format", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ cnic: "42101-1234567-1" }));

    expect(result.ok).toBe(true);
    expect(desk.getFamily("42101-1234567-1")?.cnic).toBe("42101-1234567-1");
  });

  it("R2-b: rejects CNIC missing dashes", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ cnic: "4210112345671" }));

    expectFieldError(result, "cnic");
    expect(desk.getFamily("4210112345671")).toBeUndefined();
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R2-c: rejects CNIC with wrong grouping", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ cnic: "4210-1234567-1" }));

    expectFieldError(result, "cnic");
    expect(desk.getFamily("4210-1234567-1")).toBeUndefined();
  });

  it("R3-a: accepts 11-digit phone starting with 03", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ phone: "03001234567" }));

    expect(result.ok).toBe(true);
    expect(desk.getFamily("42101-1234567-1")?.phone).toBe("03001234567");
  });

  it("R3-b: rejects 11-digit phone not starting with 03", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ phone: "04101234567" }));

    expectFieldError(result, "phone");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R3-c: rejects phone with 10 digits (just below limit)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ phone: "0300123456" }));

    expectFieldError(result, "phone");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R3-d: rejects phone with 12 digits (just above limit)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ phone: "030012345678" }));

    expectFieldError(result, "phone");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R4-a: accepts an allowed area", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ area: "Korangi" }));

    expect(result.ok).toBe(true);
    expect(desk.getFamily("42101-1234567-1")?.area).toBe("Korangi");
  });

  it("R4-b: rejects area outside allowed list", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ area: "Saddar" }));

    expectFieldError(result, "area");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R5-a: accepts members at lower limit (1)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 1, income: 8000 }));

    expect(result).toEqual({ ok: true, status: "eligible" });
    expect(desk.getFamily("42101-1234567-1")?.members).toBe(1);
  });

  it("R5-b: rejects members just below lower limit (0)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 0 }));

    expectFieldError(result, "members");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R5-c: accepts members at upper limit (20)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(
      makeInput({ cnic: "42101-2222222-2", members: 20, income: 160000 }),
    );

    expect(result).toEqual({ ok: true, status: "eligible" });
    expect(desk.getFamily("42101-2222222-2")?.members).toBe(20);
  });

  it("R5-d: rejects members just above upper limit (21)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 21 }));

    expectFieldError(result, "members");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R6-a: accepts income at lower limit (0)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ income: 0 }));

    expect(result).toEqual({ ok: true, status: "eligible" });
    expect(desk.getFamily("42101-1234567-1")?.income).toBe(0);
  });

  it("R6-b: rejects negative income (-1)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ income: -1 }));

    expectFieldError(result, "income");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R6-c: accepts income just above invalid boundary (1)", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ income: 1 }));

    expect(result).toEqual({ ok: true, status: "eligible" });
    expect(desk.getFamily("42101-1234567-1")?.income).toBe(1);
  });

  it("R7-a: rejects duplicate CNIC registration", () => {
    const desk = createRationDesk();
    const first = desk.registerFamily(
      makeInput({ name: "Fatima Bibi", cnic: "42101-1234567-1" }),
    );
    expect(first.ok).toBe(true);

    const result = desk.registerFamily(
      makeInput({ name: "Sana Bibi", cnic: "42101-1234567-1", phone: "03007654321" }),
    );

    expectFieldError(result, "cnic");
    expect(desk.getFamily("42101-1234567-1")?.name).toBe("Fatima Bibi");
  });

  it("R7-b: accepts a different CNIC when one family already exists", () => {
    const desk = createRationDesk();
    desk.registerFamily(makeInput({ cnic: "42101-1234567-1" }));

    const result = desk.registerFamily(
      makeInput({
        name: "Hina Bibi",
        cnic: "42101-7654321-1",
        phone: "03007654321",
      }),
    );

    expect(result.ok).toBe(true);
    expect(desk.getFamily("42101-1234567-1")).toBeDefined();
    expect(desk.getFamily("42101-7654321-1")?.name).toBe("Hina Bibi");
  });

  it("R7-c: treats same CNIC digits as duplicate identity", () => {
    const desk = createRationDesk();
    desk.registerFamily(makeInput({ cnic: "42101-1234567-1" }));

    const result = desk.registerFamily(
      makeInput({
        name: "Sana Bibi",
        cnic: "42101-1234567-1",
        phone: "03007654321",
      }),
    );

    expectFieldError(result, "cnic");
    expect(desk.getFamily("42101-1234567-1")?.name).toBe("Fatima Bibi");
  });

  it("R8-a: marks exactly 8000 per person as eligible", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 4, income: 32000 }));

    expect(result).toEqual({ ok: true, status: "eligible" });
  });

  it("R8-b: marks just below 8000 per person as eligible", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 4, income: 31999 }));

    expect(result).toEqual({ ok: true, status: "eligible" });
  });

  it("R8-c: marks just above 8000 per person as review", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 4, income: 32001 }));

    expect(result).toEqual({ ok: true, status: "review" });
  });

  it("R8-d: marks exactly 12000 per person as review", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 4, income: 48000 }));

    expect(result).toEqual({ ok: true, status: "review" });
  });

  it("R8-e: marks just below 12000 per person as review", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 4, income: 47999 }));

    expect(result).toEqual({ ok: true, status: "review" });
  });

  it("R8-f: marks just above 12000 per person as not eligible", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 4, income: 48001 }));

    expect(result).toEqual({ ok: true, status: "not_eligible" });
  });

  it("R9-a: masks CNIC 42101-1234567-1 on display", () => {
    expect(maskCnic("42101-1234567-1")).toBe("42101-*******-1");
  });

  it("R9-b: masks CNIC 35202-7654321-9 on display", () => {
    expect(maskCnic("35202-7654321-9")).toBe("35202-*******-9");
  });

  it("R10-a: invalid phone returns clear phone-field error and saves nothing", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ phone: "04101234567" }));

    expectFieldError(result, "phone");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });

  it("R10-b: invalid members returns clear members-field error and saves nothing", () => {
    const desk = createRationDesk();

    const result = desk.registerFamily(makeInput({ members: 21 }));

    expectFieldError(result, "members");
    expect(desk.getFamily("42101-1234567-1")).toBeUndefined();
  });
});
