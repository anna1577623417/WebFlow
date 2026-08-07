import Link from "next/link";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container>
        <div className="site-header__content">
          <Link className="site-brand" href="/">
            {siteConfig.name}
          </Link>
          <nav aria-label="主导航">
            <a href="#main-content">主要内容</a>
          </nav>
        </div>
      </Container>
    </header>
  );
}
