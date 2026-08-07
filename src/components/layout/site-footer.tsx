import { siteConfig } from "@/config/site";
import { getBuildInfo } from "@/lib/build-info";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  const buildInfo = getBuildInfo();

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__content">
          <p>{siteConfig.name}</p>
          <p>
            版本 {buildInfo.version} · 提交 {buildInfo.commit}
          </p>
        </div>
      </Container>
    </footer>
  );
}
