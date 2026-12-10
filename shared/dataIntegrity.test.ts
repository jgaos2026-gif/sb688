import { describe, expect, it } from "vitest";
import { integrityDashboardData } from "./dataIntegrity";

describe("SB688 public dashboard fixture boundary", () => {
  it("identifies its source as an unverified static demo", () => {
    expect(integrityDashboardData.sourceType).toBe("STATIC_DEMO_FIXTURE");
    expect(integrityDashboardData.evidenceStatus).toBe("UNVERIFIED");
  });

  it("does not represent the fixture's old observation time as the API serve time", () => {
    expect(integrityDashboardData.generatedAt).toContain("2026-08-13");
    expect(integrityDashboardData.servedAt).toBe("");
  });

  it("contains sample pass and fail records without claiming a live system state", () => {
    expect(integrityDashboardData.integrityChecks.some((check) => check.status === "pass")).toBe(true);
    expect(integrityDashboardData.integrityChecks.some((check) => check.status === "fail")).toBe(true);
  });
});
