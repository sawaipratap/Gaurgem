import { NextResponse } from 'next/server';
import { COOKIE, buildAuthorizeUrl, cookieOptions, createPkce, isAccountsConfigured, siteOrigin } from '@/lib/customer-account';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const origin = siteOrigin(req);
  if (!isAccountsConfigured()) return NextResponse.redirect(`${origin}/profile?error=not_configured`);

  const pkce = createPkce();
  const url = await buildAuthorizeUrl(origin, pkce);
  const res = NextResponse.redirect(url);
  res.cookies.set(
    COOKIE.oauth,
    JSON.stringify({ v: pkce.verifier, s: pkce.state, n: pkce.nonce }),
    cookieOptions(origin, 60 * 10),
  );
  return res;
}
