import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { COOKIE, discover, isAccountsConfigured, siteOrigin } from '@/lib/customer-account';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const origin = siteOrigin(req);
  const idToken = (await cookies()).get(COOKIE.idToken)?.value;

  let target = `${origin}/`;
  if (idToken && isAccountsConfigured()) {
    try {
      const d = await discover();
      const u = new URL(d.end_session_endpoint);
      u.searchParams.set('id_token_hint', idToken);
      u.searchParams.set('post_logout_redirect_uri', `${origin}/`);
      target = u.toString();
    } catch {
      // fall through: still clear our own cookies and go home
    }
  }

  const res = NextResponse.redirect(target);
  for (const n of [COOKIE.access, COOKIE.refresh, COOKIE.idToken, COOKIE.expires, COOKIE.oauth, COOKIE.signedIn, 'ga_name']) res.cookies.delete(n);
  return res;
}
