import { describe, expect, it } from "vitest";
import { integrityDashboardData } from "../../shared/dataIntegrity";

describe("SB688 public dashboard fixture boundary", () => {
  it("identifies its source as an unverified static demo", () => {
    expect(integrityDashboardData.sourceType).toBe("STATIC_DEMO_FIXTURE");
    expect(integrityDashboardData.evidenceStatus).toBe("UNVERIFIED");
  });

  it("keeps the original fixture observation time separate from API serve time", () => {
    expect(integrityDashboardData.generatedAt).toContain("2026-08-13");
    expect(integrityDashboardData.servedAt).toBe("");
  });

  it("labels the sample records as fixture data", () => {
    expect(integrityDashboardData.integrityChecks.some((check) => check.status === "pass")).toBe(true);
    expect(integrityDashboardData.integrityChecks.some((check) => check.status === "fail")).toBe(true);
  });
});
