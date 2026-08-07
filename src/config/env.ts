import { z } from "zod";

const httpUrlSchema = z
  .string()
  .url()
  .refine((value) => {
    try {
      const protocol = new URL(value).protocol;
      return protocol === "http:" || protocol === "https:";
    } catch {
      return false;
    }
  }, "must use the http or https protocol");

const vercelHostSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9.-]+(?::\d+)?$/i, "must be a host without a protocol or path");

const commitShaSchema = z.string().regex(/^[a-f0-9]{7,64}$/i, "must be a hexadecimal Git SHA");

export const environmentSchema = z.object({
  SITE_URL: httpUrlSchema.optional(),
  VERCEL_URL: vercelHostSchema.optional(),
  VERCEL_GIT_COMMIT_SHA: commitShaSchema.optional(),
});

export type Environment = Readonly<{
  siteUrl?: string;
  vercelUrl?: string;
  commitSha?: string;
}>;

export type EnvironmentInput = Readonly<
  Partial<Pick<NodeJS.ProcessEnv, "SITE_URL" | "VERCEL_URL" | "VERCEL_GIT_COMMIT_SHA">>
>;

export function readEnvironment(
  source: EnvironmentInput = process.env as EnvironmentInput,
): Environment {
  const result = environmentSchema.safeParse({
    SITE_URL: source.SITE_URL,
    VERCEL_URL: source.VERCEL_URL,
    VERCEL_GIT_COMMIT_SHA: source.VERCEL_GIT_COMMIT_SHA,
  });

  if (!result.success) {
    const names = result.error.issues
      .map((issue) => issue.path[0])
      .filter((value): value is string => typeof value === "string")
      .join(", ");

    throw new Error(`Invalid environment configuration: ${names}`);
  }

  return Object.freeze({
    siteUrl: result.data.SITE_URL,
    vercelUrl: result.data.VERCEL_URL,
    commitSha: result.data.VERCEL_GIT_COMMIT_SHA,
  });
}
