'use client';

import type { InquiryContext } from '@/lib/inquiryTypes';
import { useInquiry } from '@/components/inquiry-provider';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { t } from '@/lib/i18nUtils';
import styles from './index.module.scss';

interface InquiryProductCtaProps {
  context: Pick<
    InquiryContext,
    'productId' | 'productSlug' | 'productTitle' | 'productTitleEn' | 'productPrice' | 'pagePath'
  >;
}

export function InquiryProductCta({ context }: InquiryProductCtaProps) {
  const { openInquiry } = useInquiry();
  const { language } = useLanguage();

  const handleClick = () => {
    openInquiry({
      ...context,
      pagePath: context.pagePath,
      pageLabel: t(translations.inquiry.pages.product, language),
      language,
    });
  };

  return (
    <button type="button" className={styles.button} onClick={handleClick}>
      {t(translations.inquiry.aboutThisProduct, language)}
    </button>
  );
}