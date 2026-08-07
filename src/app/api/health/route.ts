import { getBuildInfo } from "@/lib/build-info";

export function GET() {
  const buildInfo = getBuildInfo();

  return Response.json(
    {
      status: "ok",
      version: buildInfo.version,
      commit: buildInfo.commit,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
