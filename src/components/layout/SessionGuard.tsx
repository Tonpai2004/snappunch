'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useBoothStore } from '@/store/useBoothStore';

export const SessionGuard = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const resetBooth = useBoothStore((state) => state.resetBooth);

  useEffect(() => {
    // When the app initializes (on refresh), reset the session
    // and redirect to home if they are not already there.
    if (pathname !== '/') {
      resetBooth();
      router.replace('/');
    } else {
      resetBooth();
    }
  }, []); // Run once on mount (refresh)

  return <>{children}</>;
};
