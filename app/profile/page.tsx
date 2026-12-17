import { redirect } from 'next/navigation';
import { ProfileView } from '@/components/ProfileView';
import { AccountView, SignedOutCard } from '@/components/AccountView';
import { getShopifyConfig } from '@/lib/shopify';
import {
  getCustomerOrders,
  getCustomerProfile,
  getSession,
  isAccountsConfigured,
} from '@/lib/customer-account';

export const dynamic = 'force-dynamic';

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  // Local development without a Shopify store keeps the demo profile.
  if (!getShopifyConfig().isConnected) return <ProfileView />;

  const { error } = await searchParams;
  if (!isAccountsConfigured()) return <SignedOutCard unavailable />;

  const session = await getSession();
  if (session.status === 'expired' && session.hasRefresh) redirect('/account/refresh');
  if (session.status !== 'active') return <SignedOutCard error={error} />;

  try {
    const profile = await getCustomerProfile(session.accessToken);
    let orders: Awaited<ReturnType<typeof getCustomerOrders>> = [];
    let ordersError = false;
    try {
      orders = await getCustomerOrders(session.accessToken);
    } catch {
      ordersError = true;
    }
    return <AccountView profile={profile} orders={orders} ordersError={ordersError} />;
  } catch {
    // Token rejected or API unavailable: ask the customer to sign in again.
    return <SignedOutCard error="session_expired" />;
  }
}
