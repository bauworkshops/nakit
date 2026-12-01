import type { Language } from '@/contexts/LanguageContext';

export type ContactMethod = 'email' | 'phone' | 'instagram' | 'whatsapp' | 'telegram';

export interface InquiryContext {
  pagePath: string;
  pageLabel?: string;
  productId?: string;
  productSlug?: string;
  productTitle?: string;
  productTitleEn?: string;
  productPrice?: number;
  language: Language;
}

/** Тело запроса на отправку заявки */
export interface InquirySubmitPayload {
  name?: string;
  contactMethod: ContactMethod;
  contactDetail: string;
  message?: string;
  /** Honeypot — должно оставаться пустым */
  website?: string;
  context: InquiryContext;
}

export const CONTACT_METHODS: ContactMethod[] = [
  'email',
  'phone',
  'instagram',
  'whatsapp',
  'telegram',
];