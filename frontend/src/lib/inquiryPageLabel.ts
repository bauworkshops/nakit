import type { Language } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { t } from '@/lib/i18nUtils';

/** Локализованное имя страницы по pathname */
export function getInquiryPageLabel(pathname: string, language: Language): string {
  if (pathname === '/') return t(translations.inquiry.pages.home, language);
  if (pathname === '/catalogue') return t(translations.nav.catalogue, language);
  if (pathname === '/collections') return t(translations.nav.collections, language);
  if (pathname === '/packaging') return t(translations.nav.packaging, language);
  if (pathname === '/shops') return t(translations.nav.shops, language);
  if (pathname === '/contacts') return t(translations.nav.contacts, language);
  if (pathname.startsWith('/product/')) return t(translations.inquiry.pages.product, language);
  if (pathname.startsWith('/shop/')) return t(translations.inquiry.pages.shop, language);
  return pathname;
}