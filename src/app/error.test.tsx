import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import ErrorBoundary from "@/app/error";

describe("ErrorBoundary", () => {
  it("offers a safe recovery action without rendering internal error details", async () => {
    const reset = vi.fn();
    const user = userEvent.setup();

    render(
      <ErrorBoundary
        error={new Error("database password should never be visible")}
        reset={reset}
      />,
    );

    expect(screen.getByRole("heading", { name: "页面出现了问题" })).toBeInTheDocument();
    expect(screen.queryByText("database password should never be visible")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "重试" }));

    expect(reset).toHaveBeenCalledOnce();
    expect(screen.getByRole("link", { name: "回到首页" })).toHaveAttribute("href", "/");
  });
});
