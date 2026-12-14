/**
 * Ration Desk: the business rules.
 *
 * This file is the "contract". The lead's hidden tests call these exact names,
 * so keep every name, input and output below. You build the insides.
 *
 * Rules for this file:
 * - Only rules and data here. No React, no page code, no localStorage, no database.
 * - Every function returns a result. It never shows anything on the screen.
 */

export const AREAS = ["Naya Nazimabad", "Orangi", "Korangi", "Lyari", "Malir"] as const;
export const ITEMS = ["flour", "rice", "sugar", "oil", "daal"] as const;

export type Area = (typeof AREAS)[number];
export type Item = (typeof ITEMS)[number];
export type Status = "eligible" | "review" | "not_eligible";

/** What the volunteer types when registering a family. */
export type FamilyInput = {
  name: string;
  cnic: string; // like "42101-1234567-1"
  phone: string; // like "03001234567"
  area: string;
  members: number;
  income: number; // monthly income of the whole family, in rupees
};

export type Family = FamilyInput & { status: Status };

/** Every action returns { ok: true, ... } or { ok: false, error: "clear message" }. */
export type Fail = { ok: false; error: string };
export type Result<T = object> = ({ ok: true } & T) | Fail;

export type MonthlyReport = {
  familiesServed: number;
  byArea: Record<Area, number>; // every area, 0 if nobody was served there
  stockUsed: Record<Item, number>; // every item, 0 if none was used
  notServed: string[]; // CNICs of eligible families not served in this month, in the order they were registered
};

/** All saved data. The page saves this (for example in localStorage) and gives it back next time. */
export type DeskData = unknown;

type DeskState = {
  families: Family[];
};

export type RationDesk = {
  registerFamily(input: FamilyInput): Result<{ status: Status }>;
  getFamily(cnic: string): Family | undefined;
  addStock(item: string, quantity: number): Result;
  getStock(): Record<Item, number>;
  getLowStockItems(): Item[];
  distribute(cnic: string, date: string): Result<{ slip: string; package: Record<Item, number> }>; // date like "2026-12-14"
  getMonthlyReport(month: string): MonthlyReport; // month like "2026-12"
  getData(): DeskData;
};

/** Hides the middle of a CNIC: "42101-1234567-1" becomes "42101-*******-1". */
export function maskCnic(cnic: string): string {
  return `${cnic.slice(0, 6)}*******${cnic.slice(-2)}`;
}

function isWholeNumber(value: number): boolean {
  return Number.isInteger(value);
}

function getNameError(name: string): string | null {
  if (name.trim() === "") {
    return "Name field is required. Please enter the head of family's name.";
  }
  return null;
}

function getCnicError(cnic: string): string | null {
  if (!/^\d{5}-\d{7}-\d$/.test(cnic)) {
    return "CNIC field is invalid. Use format 42101-1234567-1.";
  }
  return null;
}

function getPhoneError(phone: string): string | null {
  if (!/^03\d{9}$/.test(phone)) {
    return "Phone field is invalid. Use an 11-digit number starting with 03.";
  }
  return null;
}

function getAreaError(area: string): string | null {
  if (!AREAS.includes(area as Area)) {
    return "Area field is invalid. Choose an allowed area.";
  }
  return null;
}

function getMembersError(members: number): string | null {
  if (!isWholeNumber(members) || members < 1 || members > 20) {
    return "Members field is invalid. Enter a whole number from 1 to 20.";
  }
  return null;
}

function getIncomeError(income: number): string | null {
  if (!isWholeNumber(income) || income < 0) {
    return "Income field is invalid. Enter a whole number of 0 or more rupees.";
  }
  return null;
}

function cnicDigits(cnic: string): string {
  return cnic.replace(/\D/g, "");
}

function getValidationError(input: FamilyInput): string | null {
  return (
    getNameError(input.name) ??
    getCnicError(input.cnic) ??
    getPhoneError(input.phone) ??
    getAreaError(input.area) ??
    getMembersError(input.members) ??
    getIncomeError(input.income)
  );
}

function getEligibilityStatus(members: number, income: number): Status {
  const incomePerPerson = income / members;
  if (incomePerPerson <= 8000) {
    return "eligible";
  }
  if (incomePerPerson <= 12000) {
    return "review";
  }
  return "not_eligible";
}

function normalizeSavedState(saved?: DeskData): DeskState {
  if (
    typeof saved === "object" &&
    saved !== null &&
    "families" in saved &&
    Array.isArray((saved as { families: unknown }).families)
  ) {
    return { families: [...((saved as { families: Family[] }).families)] };
  }
  return { families: [] };
}

/**
 * Makes a desk. With saved data (from getData), it continues from that data.
 * Each desk keeps its own data: two desks never share families, stock or slips.
 */
export function createRationDesk(saved?: DeskData): RationDesk {
  const state = normalizeSavedState(saved);

  return {
    registerFamily(input: FamilyInput): Result<{ status: Status }> {
      const normalizedInput: FamilyInput = { ...input, name: input.name.trim() };
      const error = getValidationError(normalizedInput);
      if (error) {
        return { ok: false, error };
      }

      const inputDigits = cnicDigits(normalizedInput.cnic);
      const duplicate = state.families.some((family) => cnicDigits(family.cnic) === inputDigits);
      if (duplicate) {
        return { ok: false, error: "CNIC field is invalid. This CNIC is already registered." };
      }

      const status = getEligibilityStatus(normalizedInput.members, normalizedInput.income);
      state.families.push({ ...normalizedInput, status });
      return { ok: true, status };
    },

    getFamily(cnic: string): Family | undefined {
      return state.families.find((family) => family.cnic === cnic);
    },

    addStock(_item: string, _quantity: number): Result {
      return { ok: false, error: "Not built yet" };
    },

    getStock(): Record<Item, number> {
      return { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 };
    },

    getLowStockItems(): Item[] {
      return [];
    },

    distribute(_cnic: string, _date: string): Result<{ slip: string; package: Record<Item, number> }> {
      return { ok: false, error: "Not built yet" };
    },

    getMonthlyReport(_month: string): MonthlyReport {
      return {
        familiesServed: 0,
        byArea: {
          "Naya Nazimabad": 0,
          Orangi: 0,
          Korangi: 0,
          Lyari: 0,
          Malir: 0,
        },
        stockUsed: { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 },
        notServed: [],
      };
    },

    getData(): DeskData {
      return { families: state.families.map((family) => ({ ...family })) };
    },
  };
}
