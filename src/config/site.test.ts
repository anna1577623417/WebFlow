import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

describe("siteConfig", () => {
  it("owns non-empty public metadata and a parseable canonical URL", () => {
    expect(siteConfig.name).not.toHaveLength(0);
    expect(siteConfig.description).not.toHaveLength(0);
    expect(new URL(siteConfig.url).origin).toBe("http://localhost:3000");
  });

  it("is immutable", () => {
    expect(Object.isFrozen(siteConfig)).toBe(true);
  });
});
