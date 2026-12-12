'use client';

import { useInquiry } from '@/components/inquiry-provider';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { t } from '@/lib/i18nUtils';
import styles from './index.module.scss';

export function InquiryFab() {
  const { openInquiry, isOpen } = useInquiry();
  const { language } = useLanguage();

  if (isOpen) return null;

  return (
    <button
      type="button"
      className={styles.fab}
      onClick={() => openInquiry()}
      aria-label={t(translations.inquiry.fabLabel, language)}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path
          d="M21 15a4 4 0 01-4 4H7l-4 4V7a4 4 0 014-4h10a4 4 0 014 4v8z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
      <span className={styles.label}>{t(translations.inquiry.fabLabel, language)}</span>
    </button>
  );
}