import { describe, expect, it } from "vitest";

import { readEnvironment } from "@/config/env";

describe("readEnvironment", () => {
  it("returns an immutable empty configuration when no optional values are supplied", () => {
    const environment = readEnvironment({});

    expect(environment).toEqual({});
    expect(Object.isFrozen(environment)).toBe(true);
  });

  it("accepts a canonical site URL and optional commit SHA", () => {
    expect(
      readEnvironment({
        SITE_URL: "https://example.test",
        VERCEL_GIT_COMMIT_SHA: "a1b2c3d4",
      }),
    ).toEqual({
      siteUrl: "https://example.test",
      commitSha: "a1b2c3d4",
    });
  });

  it("accepts a Vercel preview host without a protocol", () => {
    expect(readEnvironment({ VERCEL_URL: "preview.example.vercel.app" })).toEqual({
      vercelUrl: "preview.example.vercel.app",
    });
  });

  it("names an invalid environment variable without exposing other values", () => {
    expect(() => readEnvironment({ SITE_URL: "not-a-url" })).toThrow(
      "Invalid environment configuration: SITE_URL",
    );
  });
});
