import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';

/**
 * Shopify Customer Account API (OAuth 2.0 + PKCE, public client).
 * Shopify hosts the sign-in page; we only hold the resulting tokens in httpOnly cookies.
 * Docs: https://shopify.dev/docs/storefronts/headless/building-with-the-customer-account-api
 */

export const COOKIE = {
  oauth: 'ga_oauth', // short-lived: PKCE verifier + state + nonce during sign-in
  access: 'ga_access',
  refresh: 'ga_refresh',
  idToken: 'ga_id',
  expires: 'ga_exp',
  signedIn: 'ga_in', // readable by the browser (no token): lets the header show "Account"
} as const;

const shop = () => (process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || '').trim();
const clientId = () => (process.env.SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID || '').trim();

export function isAccountsConfigured() {
  return Boolean(shop() && clientId());
}

/** Public origin of this site, e.g. https://gaurgem.com (SITE_URL wins, else the request's host). */
export function siteOrigin(req: Request): string {
  const fixed = (process.env.SITE_URL || '').trim().replace(/\/$/, '');
  if (fixed) return fixed;
  const h = req.headers;
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? new URL(req.url).host;
  const proto = h.get('x-forwarded-proto')?.split(',')[0] ?? new URL(req.url).protocol.replace(':', '');
  return `${proto}://${host}`;
}

interface Discovery {
  authorization_endpoint: string;
  token_endpoint: string;
  end_session_endpoint: string;
  graphql_api: string;
}

export async function discover(): Promise<Discovery> {
  const base = `https://${shop()}`;
  const [oidc, api] = await Promise.all([
    fetch(`${base}/.well-known/openid-configuration`, { next: { revalidate: 3600 } }).then((r) => r.json()),
    fetch(`${base}/.well-known/customer-account-api`, { next: { revalidate: 3600 } }).then((r) => r.json()),
  ]);
  if (!oidc?.authorization_endpoint || !api?.graphql_api) {
    throw new Error('Could not read Shopify customer account endpoints. Are customer accounts enabled?');
  }
  return {
    authorization_endpoint: oidc.authorization_endpoint,
    token_endpoint: oidc.token_endpoint,
    end_session_endpoint: oidc.end_session_endpoint,
    graphql_api: api.graphql_api,
  };
}

const b64url = (buf: Buffer) => buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

export function createPkce() {
  const verifier = b64url(randomBytes(32));
  return {
    verifier,
    challenge: b64url(createHash('sha256').update(verifier).digest()),
    state: b64url(randomBytes(16)),
    nonce: b64url(randomBytes(16)),
  };
}

export async function buildAuthorizeUrl(origin: string, pkce: ReturnType<typeof createPkce>) {
  const d = await discover();
  const url = new URL(d.authorization_endpoint);
  url.search = new URLSearchParams({
    scope: 'openid email customer-account-api:full',
    client_id: clientId(),
    response_type: 'code',
    redirect_uri: `${origin}/account/authorize`,
    state: pkce.state,
    nonce: pkce.nonce,
    code_challenge: pkce.challenge,
    code_challenge_method: 'S256',
  }).toString();
  return url.toString();
}

export interface TokenSet {
  access_token: string;
  refresh_token?: string;
  id_token?: string;
  expires_in: number;
}

async function tokenRequest(body: Record<string, string>): Promise<TokenSet> {
  const d = await discover();
  const res = await fetch(d.token_endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'gaurgem-storefront' },
    body: new URLSearchParams({ client_id: clientId(), ...body }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Shopify token endpoint responded ${res.status}`);
  return res.json();
}

export const exchangeCode = (origin: string, code: string, verifier: string) =>
  tokenRequest({ grant_type: 'authorization_code', redirect_uri: `${origin}/account/authorize`, code, code_verifier: verifier });

export const refreshTokens = (refreshToken: string) =>
  tokenRequest({ grant_type: 'refresh_token', refresh_token: refreshToken });

export function idTokenNonce(idToken: string): string | undefined {
  try {
    return JSON.parse(Buffer.from(idToken.split('.')[1], 'base64url').toString('utf8')).nonce;
  } catch {
    return undefined;
  }
}

/** Cookie attributes for a response; `secure` only when the site is served over https. */
export function cookieOptions(origin: string, maxAge: number) {
  return { httpOnly: true, sameSite: 'lax' as const, secure: origin.startsWith('https://'), path: '/', maxAge };
}

export function sessionCookies(origin: string, t: TokenSet, previous?: { refresh?: string; idToken?: string }) {
  const refreshAge = 60 * 60 * 24 * 30;
  const out: { name: string; value: string; options: ReturnType<typeof cookieOptions> }[] = [
    { name: COOKIE.access, value: t.access_token, options: cookieOptions(origin, refreshAge) },
    { name: COOKIE.expires, value: String(Date.now() + t.expires_in * 1000 - 60_000), options: cookieOptions(origin, refreshAge) },
  ];
  out.push({ name: COOKIE.signedIn, value: '1', options: { ...cookieOptions(origin, refreshAge), httpOnly: false } });
  const refresh = t.refresh_token ?? previous?.refresh;
  const id = t.id_token ?? previous?.idToken;
  if (refresh) out.push({ name: COOKIE.refresh, value: refresh, options: cookieOptions(origin, refreshAge) });
  if (id) out.push({ name: COOKIE.idToken, value: id, options: cookieOptions(origin, refreshAge) });
  return out;
}

export type SessionState =
  | { status: 'anonymous' }
  | { status: 'expired'; hasRefresh: boolean }
  | { status: 'active'; accessToken: string };

export async function getSession(): Promise<SessionState> {
  const jar = await cookies();
  const access = jar.get(COOKIE.access)?.value;
  if (!access) return { status: 'anonymous' };
  const exp = Number(jar.get(COOKIE.expires)?.value || 0);
  if (Date.now() >= exp) return { status: 'expired', hasRefresh: Boolean(jar.get(COOKIE.refresh)?.value) };
  return { status: 'active', accessToken: access };
}

async function customerQuery<T>(accessToken: string, query: string): Promise<T> {
  const d = await discover();
  const res = await fetch(d.graphql_api, {
    method: 'POST',
    // Customer Account API takes the raw access token (no "Bearer" prefix).
    headers: { 'Content-Type': 'application/json', Authorization: accessToken, 'User-Agent': 'gaurgem-storefront' },
    body: JSON.stringify({ query }),
    cache: 'no-store',
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`Customer Account API responded ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0]?.message || 'Customer Account API error');
  return json.data as T;
}

export interface CustomerProfile {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  phone: string | null;
  addresses: { id: string; formatted: string[]; isDefault: boolean }[];
}

export interface CustomerOrder {
  id: string;
  name: string;
  processedAt: string;
  financialStatus: string | null;
  fulfillmentStatus: string | null;
  total: { amount: string; currencyCode: string };
  items: { title: string; quantity: number; image: string | null }[];
}

export async function updateCustomerName(accessToken: string, firstName: string, lastName: string) {
  const data = await customerQuery<{
    customerUpdate: { userErrors: { message: string }[] };
  }>(
    accessToken,
    `mutation { customerUpdate(input: { firstName: ${JSON.stringify(firstName)}, lastName: ${JSON.stringify(lastName)} }) {
      userErrors { message }
    } }`,
  );
  const err = data.customerUpdate?.userErrors?.[0]?.message;
  if (err) throw new Error(err);
}

export async function getCustomerProfile(accessToken: string): Promise<CustomerProfile> {
  const data = await customerQuery<{
    customer: {
      firstName: string | null;
      lastName: string | null;
      emailAddress: { emailAddress: string } | null;
      phoneNumber: { phoneNumber: string } | null;
      defaultAddress: { id: string } | null;
      addresses: { nodes: { id: string; formatted: string[] }[] };
    };
  }>(
    accessToken,
    `query { customer {
      firstName lastName
      emailAddress { emailAddress }
      phoneNumber { phoneNumber }
      defaultAddress { id }
      addresses(first: 6) { nodes { id formatted } }
    } }`,
  );
  const c = data.customer;
  return {
    firstName: c.firstName,
    lastName: c.lastName,
    email: c.emailAddress?.emailAddress ?? null,
    phone: c.phoneNumber?.phoneNumber ?? null,
    addresses: c.addresses.nodes.map((a) => ({ id: a.id, formatted: a.formatted, isDefault: a.id === c.defaultAddress?.id })),
  };
}

export async function getCustomerOrders(accessToken: string): Promise<CustomerOrder[]> {
  const data = await customerQuery<{
    customer: {
      orders: {
        nodes: {
          id: string;
          name: string;
          processedAt: string;
          financialStatus: string | null;
          fulfillments: { nodes: { status: string }[] };
          totalPrice: { amount: string; currencyCode: string };
          lineItems: { nodes: { title: string; quantity: number; image: { url: string } | null }[] };
        }[];
      };
    };
  }>(
    accessToken,
    `query { customer { orders(first: 10, sortKey: PROCESSED_AT, reverse: true) { nodes {
      id name processedAt financialStatus
      fulfillments(first: 1) { nodes { status } }
      totalPrice { amount currencyCode }
      lineItems(first: 4) { nodes { title quantity image { url } } }
    } } } }`,
  );
  return data.customer.orders.nodes.map((o) => ({
    id: o.id,
    name: o.name,
    processedAt: o.processedAt,
    financialStatus: o.financialStatus,
    fulfillmentStatus: o.fulfillments.nodes[0]?.status ?? null,
    total: o.totalPrice,
    items: o.lineItems.nodes.map((i) => ({ title: i.title, quantity: i.quantity, image: i.image?.url ?? null })),
  }));
}
