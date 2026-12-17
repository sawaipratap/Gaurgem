import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { COOKIE, refreshTokens, sessionCookies, siteOrigin } from '@/lib/customer-account';

export const dynamic = 'force-dynamic';

const clear = (res: NextResponse) => {
  for (const n of [COOKIE.access, COOKIE.refresh, COOKIE.idToken, COOKIE.expires]) res.cookies.delete(n);
  return res;
};

export async function GET(req: Request) {
  const origin = siteOrigin(req);
  const jar = await cookies();
  const refresh = jar.get(COOKIE.refresh)?.value;
  if (!refresh) return clear(NextResponse.redirect(`${origin}/profile`));

  try {
    const tokens = await refreshTokens(refresh);
    const res = NextResponse.redirect(`${origin}/profile`);
    for (const c of sessionCookies(origin, tokens, { refresh, idToken: jar.get(COOKIE.idToken)?.value })) {
      res.cookies.set(c.name, c.value, c.options);
    }
    return res;
  } catch {
    // Refresh token rejected: the customer just needs to sign in again.
    return clear(NextResponse.redirect(`${origin}/profile`));
  }
}
