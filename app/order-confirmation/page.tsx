import React, { Suspense } from 'react';
import { OrderConfirmationView } from '@/components/OrderConfirmationView';

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-blush-tint flex items-center justify-center text-forest-deep font-headline text-xl">
          Preparing your keepsake receipt...
        </div>
      }
    >
      <OrderConfirmationView />
    </Suspense>
  );
}
