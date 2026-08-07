import { describe, expect, it } from "vitest";

import { getBuildInfo, shortCommit } from "@/lib/build-info";

describe("build info", () => {
  it("uses a local fallback when no commit environment is available", () => {
    expect(getBuildInfo({})).toEqual({
      version: "0.1.0",
      commit: "development",
    });
  });

  it("prefers the Vercel commit and renders a safe short identifier", () => {
    expect(
      getBuildInfo({
        VERCEL_GIT_COMMIT_SHA: "a1b2c3d4e5f60718293a4b5c6d7e8f9012345678",
        GITHUB_SHA: "fedcba9876543210",
      }),
    ).toEqual({
      version: "0.1.0",
      commit: "a1b2c3d4e5f6",
    });
  });

  it("does not expose malformed commit values", () => {
    expect(shortCommit("not-a-commit")).toBe("development");
  });
});
