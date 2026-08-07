import packageJson from "../../package.json";

export type BuildInfoSource = Readonly<
  Partial<Pick<NodeJS.ProcessEnv, "VERCEL_GIT_COMMIT_SHA" | "GITHUB_SHA">>
>;

export type BuildInfo = Readonly<{
  version: string;
  commit: string;
}>;

const commitPattern = /^[a-f0-9]{7,64}$/i;

export function shortCommit(value: string | undefined): string {
  if (!value || !commitPattern.test(value)) {
    return "development";
  }

  return value.slice(0, 12);
}

export function getBuildInfo(source: BuildInfoSource = process.env as BuildInfoSource): BuildInfo {
  const commit = source.VERCEL_GIT_COMMIT_SHA ?? source.GITHUB_SHA;

  return Object.freeze({
    version: packageJson.version,
    commit: shortCommit(commit),
  });
}
