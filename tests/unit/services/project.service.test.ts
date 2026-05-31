import { describe, it, expect, vi, beforeEach } from "vitest";
import { slugify } from "../../../apps/web/lib/utils";

describe("slugify utility", () => {
  it("converts title to slug", () => {
    expect(slugify("Golden Gate Bridge")).toBe("golden-gate-bridge");
  });

  it("removes special characters", () => {
    expect(slugify("Bridge & Tunnel: Phase 1!")).toBe("bridge-tunnel-phase-1");
  });

  it("handles multiple spaces", () => {
    expect(slugify("  Water  Treatment   Plant  ")).toBe("water-treatment-plant");
  });
});

describe("Lead validation", () => {
  it("validates correct lead data", async () => {
    const { validateRequest, leadSchema } = await import("../../../apps/web/lib/validation");
    const result = validateRequest(leadSchema, {
      name: "John Smith",
      email: "john@example.com",
      message: "I need structural engineering services for my project in downtown.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", async () => {
    const { validateRequest, leadSchema } = await import("../../../apps/web/lib/validation");
    const result = validateRequest(leadSchema, {
      name: "John Smith",
      email: "not-an-email",
      message: "I need structural engineering services for my project in downtown.",
    });
    expect(result.success).toBe(false);
  });

  it("rejects message that is too short", async () => {
    const { validateRequest, leadSchema } = await import("../../../apps/web/lib/validation");
    const result = validateRequest(leadSchema, {
      name: "John Smith",
      email: "john@example.com",
      message: "Too short",
    });
    expect(result.success).toBe(false);
  });
});
