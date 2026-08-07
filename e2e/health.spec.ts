import { expect, test } from "@playwright/test";

test("exposes only the approved non-sensitive health signal", async ({ request }) => {
  const response = await request.get("/api/health");
  const payload: unknown = await response.json();

  expect(response.status()).toBe(200);
  expect(response.headers()["cache-control"]).toBe("no-store");
  expect(response.headers()["content-type"]).toContain("application/json");
  expect(payload).toEqual({
    status: "ok",
    version: expect.any(String),
    commit: expect.any(String),
  });
  expect(Object.keys(payload as Record<string, unknown>).sort()).toEqual([
    "commit",
    "status",
    "version",
  ]);
});
