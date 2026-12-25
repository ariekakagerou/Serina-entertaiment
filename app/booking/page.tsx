import React, { Suspense } from 'react';
import { api } from '@/services/api';
import CastingShowcaseClient from '@/components/booking/CastingShowcaseClient';

export default async function BookingPage() {
  const talents = await api.talents.getAll();

  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">
            Loading Casting Showcase...
          </p>
        </div>
      }
    >
      <CastingShowcaseClient talents={talents} />
    </Suspense>
  );
}
