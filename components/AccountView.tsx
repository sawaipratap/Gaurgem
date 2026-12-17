import React from 'react';
import Link from 'next/link';
import type { CustomerOrder, CustomerProfile } from '@/lib/customer-account';
import { StoreHeader } from './StoreHeader';
import { StoreFooter } from './StoreFooter';
import { SignedInMarker } from './SignedInMarker';
import { saveName } from '@/lib/account-actions';

const button =
  'inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-forest-deep transition-colors';

const ERRORS: Record<string, string> = {
  denied: 'Sign-in was cancelled. You can try again any time.',
  session_expired: 'That sign-in took too long. Please try again.',
  state_mismatch: 'Something went wrong while signing in. Please try again.',
  nonce_mismatch: 'Something went wrong while signing in. Please try again.',
  token_exchange_failed: 'We could not finish signing you in. Please try again.',
  not_configured: 'Customer accounts are not set up yet.',
};

export function AccountShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-blush-tint text-forest-ink font-body">
      <StoreHeader showAnnouncement={false} />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 md:px-6 py-10 flex flex-col gap-6">{children}</main>
      <StoreFooter />
    </div>
  );
}

export function SignedOutCard({ error, unavailable }: { error?: string; unavailable?: boolean }) {
  return (
    <AccountShell>
      <section className="rounded-2xl bg-cream-paper p-6 md:p-8 flex flex-col gap-4 items-start">
        <h1 className="font-headline text-3xl font-bold text-forest-ink lowercase">your account</h1>
        {error && (
          <p role="alert" className="text-sm font-medium text-coral-red">
            {ERRORS[error] ?? 'Something went wrong. Please try again.'}
          </p>
        )}
        {unavailable ? (
          <p className="text-sm text-light-on-surface-variant">Accounts are not available yet. Check back soon!</p>
        ) : (
          <>
            <p className="text-sm text-light-on-surface-variant">
              Sign in to see your orders, tracking and saved addresses. We&apos;ll email you a one-time code, so
              there is no password to remember.
            </p>
            <a href="/account/login" className={button}>
              Sign in
            </a>
          </>
        )}
      </section>
    </AccountShell>
  );
}

const money = (m: { amount: string; currencyCode: string }) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: m.currencyCode }).format(Number(m.amount));

const pretty = (s: string | null) =>
  s ? s.toLowerCase().replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()) : null;

export function AccountView({
  profile,
  orders,
  ordersError,
}: {
  profile: CustomerProfile;
  orders: CustomerOrder[];
  ordersError?: boolean;
}) {
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(' ');
  return (
    <AccountShell>
      <SignedInMarker firstName={profile.firstName} />
      <section className="rounded-2xl bg-cream-paper p-6 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-headline text-3xl font-bold text-forest-ink lowercase">
              hi{profile.firstName ? `, ${profile.firstName}` : ''}!
            </h1>
            <p className="text-sm text-light-on-surface-variant mt-1">
              {[name, profile.email, profile.phone].filter(Boolean).join(' • ')}
            </p>
          </div>
          <a href="/account/logout" className="shrink-0 text-sm font-semibold underline hover:text-coral-red">
            Sign out
          </a>
        </div>
      </section>

      {!profile.firstName && (
        <section id="details" className="rounded-2xl bg-cream-paper p-6 flex flex-col gap-3">
          <h2 className="font-headline text-xl font-semibold">Your details</h2>
          <form action={saveName} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
            <label className="flex flex-col gap-1 text-xs font-semibold">
              First name
              <input
                name="firstName"
                required
                maxLength={60}
                defaultValue={profile.firstName ?? ''}
                autoComplete="given-name"
                className="rounded-xl bg-blush-tint px-4 py-3 text-sm font-normal outline-none focus:ring-2 focus:ring-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold">
              Last name
              <input
                name="lastName"
                maxLength={60}
                defaultValue={profile.lastName ?? ''}
                autoComplete="family-name"
                className="rounded-xl bg-blush-tint px-4 py-3 text-sm font-normal outline-none focus:ring-2 focus:ring-light-primary"
              />
            </label>
            <button type="submit" className={button}>
              Save
            </button>
          </form>
        </section>
      )}

      <section id="orders" className="rounded-2xl bg-cream-paper p-6 flex flex-col gap-4">
        <h2 className="font-headline text-xl font-semibold">My orders</h2>
        {ordersError ? (
          <p className="text-sm text-light-on-surface-variant">We couldn&apos;t load your orders right now. Please refresh in a moment.</p>
        ) : orders.length === 0 ? (
          <p className="text-sm text-light-on-surface-variant">
            No orders yet. <Link href="/" className="underline">Find something you love</Link>.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {orders.map((o) => (
              <li key={o.id} className="rounded-xl bg-blush-tint p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-headline font-semibold">{o.name}</span>
                  <span className="font-semibold tabular-nums">{money(o.total)}</span>
                </div>
                <p className="text-xs text-light-on-surface-variant">
                  {new Date(o.processedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  {[pretty(o.fulfillmentStatus), pretty(o.financialStatus)].filter(Boolean).map((s) => ` • ${s}`).join('')}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {o.items.map((i, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      {i.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={i.image} alt="" className="w-10 h-12 object-cover rounded" />
                      )}
                      <span className="flex-1 min-w-0 truncate">{i.title}</span>
                      <span className="text-xs text-light-on-surface-variant">×{i.quantity}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="addresses" className="rounded-2xl bg-cream-paper p-6 flex flex-col gap-3">
        <h2 className="font-headline text-xl font-semibold">Saved addresses</h2>
        {profile.addresses.length === 0 ? (
          <p className="text-sm text-light-on-surface-variant">No saved addresses. You can add one at checkout.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {profile.addresses.map((a) => (
              <li key={a.id} className="rounded-xl bg-blush-tint p-4 text-sm leading-relaxed">
                {a.isDefault && (
                  <span className="inline-block mb-1 px-2 py-0.5 rounded-full bg-butter-yellow text-[11px] font-semibold uppercase">
                    Default
                  </span>
                )}
                {a.formatted.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </li>
            ))}
          </ul>
        )}
      </section>
    </AccountShell>
  );
}
