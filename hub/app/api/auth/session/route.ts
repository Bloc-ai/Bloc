import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAnon } from "@/lib/supabase-server";

// Mirrors the browser's Supabase session into an HttpOnly cookie so server code
// (middleware, server actions) can see it without exposing it to page scripts.
// Previously AuthContext wrote `sb-access-token` via document.cookie, which made
// the JWT readable by any script on the page.

const COOKIE = "sb-access-token";

// Same-origin only. The bearer token travels in a custom header, so a cross-site
// form/fetch can't send it without a CORS preflight (which we never approve); the
// Origin check is defence in depth against login-CSRF.
function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  return !origin || origin === req.nextUrl.origin;
}

function bearer(req: NextRequest): string | null {
  const h = req.headers.get("authorization");
  return h?.startsWith("Bearer ") ? h.slice(7).trim() : null;
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const token = bearer(req);
  if (!token) return NextResponse.json({ error: "Missing token" }, { status: 401 });

  const supabase = getSupabaseAnon();
  if (!supabase) return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return NextResponse.json({ error: "Invalid session" }, { status: 401 });

  // Don't outlive the JWT itself.
  let maxAge = 3600;
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
    if (typeof payload.exp === "number") {
      maxAge = Math.max(0, Math.min(maxAge, payload.exp - Math.floor(Date.now() / 1000)));
    }
  } catch {
    /* keep default */
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    secure: req.nextUrl.protocol === "https:",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
  return res;
}

export async function DELETE(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
