import { readEnvironment } from "@/config/env";

export type SiteConfig = Readonly<{
  name: string;
  description: string;
  url: string;
}>;

function resolveCanonicalUrl(): string {
  const environment = readEnvironment();

  if (environment.siteUrl) {
    return environment.siteUrl;
  }

  if (environment.vercelUrl) {
    return `https://${environment.vercelUrl}`;
  }

  return "http://localhost:3000";
}

export const siteConfig: SiteConfig = Object.freeze({
  name: "Leon CMS",
  description: "M0 infrastructure baseline",
  url: resolveCanonicalUrl(),
});
