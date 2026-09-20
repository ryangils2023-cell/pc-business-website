import { describe, expect, it } from "vitest";

import { calculateConfigPrice, checkCompatibility, type ConfigSelection } from "@/lib/configurator";

const validSelection: ConfigSelection = {
  budgetId: "budget-1800-2500",
  useCase: "gaming",
  cpuId: "cpu-r7-7700",
  gpuId: "gpu-rx-7800xt",
  ramId: "ram-32",
  storageId: "storage-2tb",
  caseId: "case-premium",
  extraIds: ["extra-wifi7"],
};

describe("calculateConfigPrice", () => {
  it("returns a deterministic total", () => {
    expect(calculateConfigPrice(validSelection)).toBe(2302);
  });

  it("adds motherboard and extras into total", () => {
    const withoutExtra = calculateConfigPrice({ ...validSelection, extraIds: [] });
    const withExtra = calculateConfigPrice({ ...validSelection, extraIds: ["extra-service"] });
    expect(withExtra - withoutExtra).toBe(149);
  });
});

describe("checkCompatibility", () => {
  it("passes compatible selections", () => {
    const result = checkCompatibility(validSelection);
    expect(result.isCompatible).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  it("flags gpu length over case clearance", () => {
    const result = checkCompatibility({ ...validSelection, gpuId: "gpu-rtx-4080s", caseId: "case-compact" });
    expect(result.isCompatible).toBe(false);
    expect(result.issues.join(" ")).toContain("clearance");
  });

  it("flags PSU headroom issues", () => {
    const result = checkCompatibility({ ...validSelection, gpuId: "gpu-rx-7900xtx", cpuId: "cpu-r9-9950x", caseId: "case-compact" });
    expect(result.isCompatible).toBe(false);
    expect(result.issues.join(" ")).toContain("PSU");
  });

  it("flags when total is outside selected budget range", () => {
    const result = checkCompatibility({ ...validSelection, budgetId: "budget-900-1200" });
    expect(result.isCompatible).toBe(false);
    expect(result.issues.join(" ")).toContain("outside selected budget range");
  });

});
