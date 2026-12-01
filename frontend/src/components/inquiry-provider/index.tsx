'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import type { InquiryContext } from '@/lib/inquiryTypes';
import { getInquiryPageLabel } from '@/lib/inquiryPageLabel';

interface InquiryContextValue {
  isOpen: boolean;
  activeContext: InquiryContext | null;
  openInquiry: (override?: Partial<InquiryContext>) => void;
  closeInquiry: () => void;
}

const InquiryUiContext = createContext<InquiryContextValue | undefined>(undefined);

function buildBaseContext(
  pathname: string,
  language: InquiryContext['language'],
): InquiryContext {
  return {
    pagePath: pathname || '/',
    pageLabel: getInquiryPageLabel(pathname || '/', language),
    language,
  };
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [activeContext, setActiveContext] = useState<InquiryContext | null>(null);

  const openInquiry = useCallback(
    (override?: Partial<InquiryContext>) => {
      const base = buildBaseContext(pathname, language);
      const merged: InquiryContext = {
        ...base,
        ...override,
        language: override?.language ?? language,
      };
      setActiveContext(merged);
      setIsOpen(true);
    },
    [pathname, language],
  );

  const closeInquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ isOpen, activeContext, openInquiry, closeInquiry }),
    [isOpen, activeContext, openInquiry, closeInquiry],
  );

  return <InquiryUiContext.Provider value={value}>{children}</InquiryUiContext.Provider>;
}

export function useInquiry() {
  const ctx = useContext(InquiryUiContext);
  if (!ctx) {
    throw new Error('useInquiry must be used within InquiryProvider');
  }
  return ctx;
}