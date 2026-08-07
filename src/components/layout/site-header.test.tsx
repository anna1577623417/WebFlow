import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/ui/skip-link";

describe("SiteHeader", () => {
  it("provides a brand link and labelled navigation landmark", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Leon CMS" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("navigation", { name: "主导航" })).toBeInTheDocument();
  });

  it("keeps the skip link aligned with the main content target", () => {
    render(
      <>
        <SkipLink />
        <main id="main-content">内容</main>
      </>,
    );

    expect(screen.getByRole("link", { name: "跳到主要内容" })).toHaveAttribute(
      "href",
      "#main-content",
    );
    expect(document.getElementById("main-content")).toBeInTheDocument();
  });
});
