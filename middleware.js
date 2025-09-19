import { NextResponse } from "next/server";

export function middleware(req) {
  const ua = req.headers.get("user-agent") || "";
  const isMobileOrTablet = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(ua);

  if (isMobileOrTablet) {
    return NextResponse.rewrite(new URL("/mobile-block", req.url));
  }
  return NextResponse.next();
}
