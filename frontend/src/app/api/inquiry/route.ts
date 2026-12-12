import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { validateInquiryPayload } from '@/lib/inquiryValidation';
import type { InquirySubmitPayload } from '@/lib/inquiryTypes';

const MAX_BODY_BYTES = 8 * 1024;
const DEFAULT_TO = 'u.baukina@gmail.com';

/** Добавляет https:// если в env указан только хост (bau-designs.com) */
function normalizeSiteBase(input: string): string {
  const trimmed = input.replace(/\/$/, '');
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

/** Apex + www для одного домена */
function expandAllowedSiteUrls(siteUrl: string | undefined): string[] {
  if (!siteUrl?.trim()) return [];
  const base = normalizeSiteBase(siteUrl.trim());
  const urls = [base];
  try {
    const u = new URL(base);
    const host = u.hostname;
    const portSuffix = u.port ? `:${u.port}` : '';
    if (host.startsWith('www.')) {
      urls.push(`${u.protocol}//${host.slice(4)}${portSuffix}`);
    } else if (!host.includes('localhost') && !host.startsWith('127.')) {
      urls.push(`${u.protocol}//www.${host}${portSuffix}`);
    }
  } catch {
    // ignore invalid URL
  }
  return urls;
}

function isAllowedOrigin(origin: string | null, referer: string | null): boolean {
  const candidates = [
    ...expandAllowedSiteUrls(process.env.NEXT_PUBLIC_SITE_URL),
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ];

  if (origin) {
    return candidates.some((base) => {
      try {
        return new URL(base).origin === origin;
      } catch {
        return base === origin;
      }
    });
  }

  if (referer) {
    try {
      const refOrigin = new URL(referer).origin;
      return candidates.some((base) => {
        try {
          return new URL(base).origin === refOrigin;
        } catch {
          return false;
        }
      });
    } catch {
      return false;
    }
  }

  return process.env.NODE_ENV === 'development';
}

function buildAbsolutePageUrl(path: string, request: NextRequest): string {
  const expanded = expandAllowedSiteUrls(process.env.NEXT_PUBLIC_SITE_URL);
  const base = expanded[0];
  if (base) return `${base}${path}`;
  const origin = request.headers.get('origin') ?? request.nextUrl.origin;
  return `${origin}${path}`;
}

function formatEmail(payload: InquirySubmitPayload, pageUrl: string) {
  const { context } = payload;
  const lines: string[] = [
    'New inquiry from Bau website',
    '',
    `Time (UTC): ${new Date().toISOString()}`,
    `Language: ${context.language}`,
    `Page path: ${context.pagePath}`,
    `Page URL: ${pageUrl}`,
  ];

  if (context.pageLabel) lines.push(`Page label: ${context.pageLabel}`);

  if (context.productId || context.productTitle) {
    lines.push('', '--- Product ---');
    if (context.productTitle) lines.push(`Title: ${context.productTitle}`);
    if (context.productTitleEn) lines.push(`Title (EN): ${context.productTitleEn}`);
    if (context.productSlug) lines.push(`Slug: ${context.productSlug}`);
    if (context.productId) lines.push(`ID: ${context.productId}`);
    if (context.productPrice != null) lines.push(`Price: ${context.productPrice}`);
  }

  lines.push(
    '',
    '--- Contact ---',
    `Name: ${payload.name?.trim() || '(not provided)'}`,
    `Method: ${payload.contactMethod}`,
    `Detail: ${payload.contactDetail}`,
    '',
    '--- Message ---',
    payload.message?.trim() || '(empty)',
  );

  const text = lines.join('\n');
  const html = lines
    .map((line) => (line === '' ? '<br/>' : `<p>${escapeHtml(line)}</p>`))
    .join('\n');

  const subjectProduct = context.productTitle ?? context.pageLabel ?? context.pagePath;
  const subject = `[Bau Inquiry] ${subjectProduct} — ${payload.contactMethod}`;

  return { subject, text, html };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request.headers.get('origin'), request.headers.get('referer'))) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const contentLength = request.headers.get('content-length');
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
    }
    raw = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const validated = validateInquiryPayload(raw);
  if (!validated.ok) {
    if (validated.error === 'Spam detected') {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.INQUIRY_FROM_EMAIL;
  const toEmail = process.env.INQUIRY_TO_EMAIL || DEFAULT_TO;

  if (!apiKey || !fromEmail) {
    console.error('Inquiry API: RESEND_API_KEY or INQUIRY_FROM_EMAIL is not set');
    return NextResponse.json({ error: 'Mail not configured' }, { status: 503 });
  }

  const pageUrl = buildAbsolutePageUrl(validated.data.context.pagePath, request);
  const { subject, text, html } = formatEmail(validated.data, pageUrl);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: validated.data.contactMethod === 'email' ? validated.data.contactDetail : undefined,
      subject,
      text,
      html,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Inquiry send failed:', err);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 502 });
  }
}