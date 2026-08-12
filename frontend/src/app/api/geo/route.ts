import { NextResponse } from "next/server";

const IP_API_URL = "http://ip-api.com/json";

function getClientIp(request: Request): string | null {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  return request.headers.get("x-real-ip");
}

export async function GET(request: Request) {
  const ip = getClientIp(request);

  if (!ip || ip === "127.0.0.1" || ip === "::1") {
    return NextResponse.json({ countryCode: null });
  }

  try {
    const response = await fetch(`${IP_API_URL}/${ip}?fields=status,countryCode`, {
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      return NextResponse.json({ countryCode: null });
    }

    const data = (await response.json()) as { status?: string; countryCode?: string };

    if (data.status !== "success" || !data.countryCode) {
      return NextResponse.json({ countryCode: null });
    }

    return NextResponse.json({ countryCode: data.countryCode });
  } catch {
    return NextResponse.json({ countryCode: null });
  }
}
