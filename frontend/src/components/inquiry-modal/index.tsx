'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useInquiry } from '@/components/inquiry-provider';
import { useLanguage } from '@/contexts/LanguageContext';
import { CURRENCY_SYMBOL } from '@/lib/constants';
import {
  CONTACT_METHODS,
  type ContactMethod,
  type InquirySubmitPayload,
} from '@/lib/inquiryTypes';
import { validateContactDetail } from '@/lib/inquiryValidation';
import { translations } from '@/lib/translations';
import { t } from '@/lib/i18nUtils';
import styles from './index.module.scss';

const LOCALE = 'en-US';

function methodLabel(method: ContactMethod, language: ReturnType<typeof useLanguage>['language']) {
  const map = {
    email: translations.inquiry.methods.email,
    phone: translations.inquiry.methods.phone,
    instagram: translations.inquiry.methods.instagram,
    whatsapp: translations.inquiry.methods.whatsapp,
    telegram: translations.inquiry.methods.telegram,
  };
  return t(map[method], language);
}

export function InquiryModal() {
  const { isOpen, activeContext, closeInquiry } = useInquiry();
  const { language } = useLanguage();

  const [name, setName] = useState('');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('email');
  const [contactDetail, setContactDetail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const resetForm = useCallback(() => {
    setName('');
    setContactMethod('email');
    setContactDetail('');
    setMessage('');
    setHoneypot('');
    setFieldError('');
    setFormError('');
    setSuccess(false);
  }, []);

  const handleClose = useCallback(() => {
    resetForm();
    closeInquiry();
  }, [resetForm, closeInquiry]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => nameInputRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) handleClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, handleClose]);

  if (!isOpen || !activeContext) return null;

  const contactInputType =
    contactMethod === 'email' ? 'email' : contactMethod === 'phone' || contactMethod === 'whatsapp' ? 'tel' : 'text';

  const validateForm = (): boolean => {
    if (!validateContactDetail(contactMethod, contactDetail)) {
      if (contactMethod === 'email') {
        setFieldError(t(translations.inquiry.errors.email, language));
      } else if (contactMethod === 'phone' || contactMethod === 'whatsapp') {
        setFieldError(t(translations.inquiry.errors.phone, language));
      } else {
        setFieldError(t(translations.inquiry.errors.contactRequired, language));
      }
      return false;
    }
    setFieldError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!validateForm()) return;

    const payload: InquirySubmitPayload = {
      name: name.trim() || undefined,
      contactMethod,
      contactDetail: contactDetail.trim(),
      message: message.trim() || undefined,
      website: honeypot,
      context: activeContext,
    };

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 503) {
          setFormError(t(translations.inquiry.errors.notConfigured, language));
        } else {
          setFormError(
            typeof data.error === 'string'
              ? data.error
              : t(translations.inquiry.errors.submitFailed, language),
          );
        }
        return;
      }

      setSuccess(true);
    } catch {
      console.error('Inquiry submit failed');
      setFormError(t(translations.inquiry.errors.submitFailed, language));
    } finally {
      setSubmitting(false);
    }
  };

  const context = activeContext;

  return (
    <div className={styles.overlay} onClick={handleClose} aria-hidden={false}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-dialog-title"
        onClick={(ev) => ev.stopPropagation()}
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={handleClose}
          aria-label={t(translations.inquiry.close, language)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h2 id="inquiry-dialog-title" className={styles.title}>
          {t(translations.inquiry.title, language)}
        </h2>

        <div className={styles.context}>
          <div>{t(translations.inquiry.fromPage, language)}: {context.pageLabel ?? context.pagePath}</div>
          {context.productTitle && <SummaryProduct context={context} />}
        </div>

        {success ? (
          <ButtonSuccess language={language} onClose={handleClose} />
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <HoneypotField value={honeypot} onChange={setHoneypot} />

            <div className={styles.field}>
              <label className={styles.label} htmlFor="inquiry-name">
                {t(translations.inquiry.name, language)}{' '}
                <span className={styles.optional}>{t(translations.inquiry.nameOptional, language)}</span>
              </label>
              <input
                ref={nameInputRef}
                id="inquiry-name"
                className={styles.input}
                type="text"
                autoComplete="name"
                value={name}
                onChange={(ev) => setName(ev.target.value)}
                maxLength={120}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="inquiry-contact-method">
                {t(translations.inquiry.contactMethod, language)}
              </label>
              <div className={styles.selectWrap}>
                <select
                  id="inquiry-contact-method"
                  className={styles.select}
                  value={contactMethod}
                  onChange={(ev) => {
                    setContactMethod(ev.target.value as ContactMethod);
                    setFieldError('');
                  }}
                >
                  {CONTACT_METHODS.map((method) => (
                    <option key={method} value={method}>
                      {methodLabel(method, language)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="inquiry-contact">
                {t(translations.inquiry.contactDetail, language)}
              </label>
              <input
                id="inquiry-contact"
                className={styles.input}
                type={contactInputType}
                value={contactDetail}
                onChange={(ev) => {
                  setContactDetail(ev.target.value);
                  setFieldError('');
                }}
                placeholder={t(translations.inquiry.placeholders[contactMethod], language)}
                required
              />
              {fieldError && <p className={styles.fieldError}>{fieldError}</p>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="inquiry-message">
                {t(translations.inquiry.message, language)}{' '}
                <span className={styles.optional}>{t(translations.inquiry.nameOptional, language)}</span>
              </label>
              <textarea
                id="inquiry-message"
                className={styles.textarea}
                value={message}
                onChange={(ev) => setMessage(ev.target.value)}
                maxLength={2000}
              />
            </div>

            {formError && <p className={styles.formError}>{formError}</p>}

            <button type="submit" className={styles.submit} disabled={submitting}>
              {submitting ? t(translations.inquiry.submitting, language) : t(translations.inquiry.submit, language)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/** Избегаем лишних абстракций — мелкие подкомпоненты в том же файле */
function SummaryProduct({
  context,
}: {
  context: NonNullable<ReturnType<typeof useInquiry>['activeContext']>;
}) {
  return (
    <p className={styles.contextProduct}>
      {context.productTitle}
      {context.productPrice != null && (
        <>
          {' — '}
          {context.productPrice.toLocaleString(LOCALE)} {CURRENCY_SYMBOL}
        </>
      )}
    </p>
  );
}

function ButtonSuccess({
  language,
  onClose,
}: {
  language: ReturnType<typeof useLanguage>['language'];
  onClose: () => void;
}) {
  return (
    <div className={styles.success}>
      <p>{t(translations.inquiry.success, language)}</p>
      <button type="button" className={styles.submit} onClick={onClose}>
        {t(translations.inquiry.close, language)}
      </button>
    </div>
  );
}

function HoneypotField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className={styles.honeypot} aria-hidden>
      <label htmlFor="inquiry-website">Website</label>
      <input
        id="inquiry-website"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(ev) => onChange(ev.target.value)}
      />
    </div>
  );
}