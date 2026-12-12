'use client';

import type { ReactNode } from 'react';
import { InquiryProvider } from '@/components/inquiry-provider';
import { InquiryFab } from '@/components/inquiry-fab';
import { InquiryModal } from '@/components/inquiry-modal';

export function InquiryShell({ children }: { children: ReactNode }) {
  return (
    <InquiryProvider>
      {children}
      <InquiryFab />
      <InquiryModal />
    </InquiryProvider>
  );
}