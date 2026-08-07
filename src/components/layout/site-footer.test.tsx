import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/layout/site-footer";

describe("SiteFooter", () => {
  it("renders the site identity and non-sensitive build information", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("contentinfo")).toHaveTextContent("Leon CMS");
    expect(screen.getByRole("contentinfo")).toHaveTextContent("版本 0.1.0");
    expect(screen.getByRole("contentinfo")).toHaveTextContent("提交 development");
    expect(screen.getByRole("contentinfo")).not.toHaveTextContent("VERCEL_GIT_COMMIT_SHA");
  });
});
