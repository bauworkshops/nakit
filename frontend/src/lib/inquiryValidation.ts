import {
  CONTACT_METHODS,
  type ContactMethod,
  type InquiryContext,
  type InquirySubmitPayload,
} from '@/lib/inquiryTypes';
import type { Language } from '@/contexts/LanguageContext';

const LANGUAGES: Language[] = ['eng', 'rus', 'srb'];

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

const MAX_NAME = 120;
const MAX_CONTACT = 254;
const MAX_MESSAGE = 2000;

export function validateEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_CONTACT) return false;
  return EMAIL_PATTERN.test(trimmed);
}

export function validatePhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_CONTACT) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

export function validateContactDetail(method: ContactMethod, value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_CONTACT) return false;

  switch (method) {
    case 'email':
      return validateEmail(trimmed);
    case 'phone':
    case 'whatsapp':
      return validatePhone(trimmed);
    case 'instagram':
    case 'telegram':
      return trimmed.length >= 2;
    default:
      return false;
  }
}

export type InquiryValidationResult =
  | { ok: true; data: InquirySubmitPayload }
  | { ok: false; error: string };

export function validateInquiryPayload(body: unknown): InquiryValidationResult {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid body' };
  }

  const raw = body as Record<string, unknown>;

  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return { ok: false, error: 'Spam detected' };
  }

  const contactMethod = raw.contactMethod;
  if (typeof contactMethod !== 'string' || !CONTACT_METHODS.includes(contactMethod as ContactMethod)) {
    return { ok: false, error: 'Invalid contact method' };
  }

  const contactDetail = raw.contactDetail;
  if (typeof contactDetail !== 'string') {
    return { ok: false, error: 'Invalid contact detail' };
  }

  if (!validateContactDetail(contactMethod as ContactMethod, contactDetail)) {
    return { ok: false, error: 'Invalid contact detail for method' };
  }

  let name: string | undefined;
  if (raw.name !== undefined && raw.name !== null && raw.name !== '') {
    if (typeof raw.name !== 'string' || raw.name.trim().length > MAX_NAME) {
      return { ok: false, error: 'Invalid name' };
    }
    name = raw.name.trim();
  }

  let message: string | undefined;
  if (raw.message !== undefined && raw.message !== null && raw.message !== '') {
    if (typeof raw.message !== 'string' || raw.message.length > MAX_MESSAGE) {
      return { ok: false, error: 'Invalid message' };
    }
    message = raw.message.trim();
  }

  const ctx = raw.context;
  if (!ctx || typeof ctx !== 'object') {
    return { ok: false, error: 'Invalid context' };
  }

  const ctxRecord = ctx as Record<string, unknown>;
  const pagePath = ctxRecord.pagePath;
  if (typeof pagePath !== 'string' || !pagePath.startsWith('/') || pagePath.length > 512) {
    return { ok: false, error: 'Invalid page path' };
  }

  const language = ctxRecord.language;
  if (typeof language !== 'string' || !LANGUAGES.includes(language as Language)) {
    return { ok: false, error: 'Invalid language' };
  }

  const context: InquiryContext = {
    pagePath,
    language: language as Language,
  };

  if (typeof ctxRecord.pageLabel === 'string' && ctxRecord.pageLabel.length <= 200) {
    context.pageLabel = ctxRecord.pageLabel;
  }
  if (typeof ctxRecord.productId === 'string' && ctxRecord.productId.length <= 64) {
    context.productId = ctxRecord.productId;
  }
  if (typeof ctxRecord.productSlug === 'string' && ctxRecord.productSlug.length <= 200) {
    context.productSlug = ctxRecord.productSlug;
  }
  if (typeof ctxRecord.productTitle === 'string' && ctxRecord.productTitle.length <= 500) {
    context.productTitle = ctxRecord.productTitle;
  }
  if (typeof ctxRecord.productTitleEn === 'string' && ctxRecord.productTitleEn.length <= 500) {
    context.productTitleEn = ctxRecord.productTitleEn;
  }
  if (typeof ctxRecord.productPrice === 'number' && Number.isFinite(ctxRecord.productPrice)) {
    context.productPrice = ctxRecord.productPrice;
  }

  return {
    ok: true,
    data: {
      name,
      contactMethod: contactMethod as ContactMethod,
      contactDetail: contactDetail.trim(),
      message,
      context,
    },
  };
}