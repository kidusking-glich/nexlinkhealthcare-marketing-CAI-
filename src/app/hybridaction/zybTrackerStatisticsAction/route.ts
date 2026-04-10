import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const callback = request.nextUrl.searchParams.get("__callback__");

  if (callback) {
    const body = `${callback}(${JSON.stringify({ ok: true })});`;
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json({ ok: true });
}
