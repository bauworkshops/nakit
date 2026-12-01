# Inquiry feature — design & implementation plan

**Status:** implemented (see `frontend/src/components/inquiry-*`, `frontend/src/app/api/inquiry/route.ts`)  
**Recipient:** `u.baukina@gmail.com` (matches `contacts` page default / `registry.contact_email`)  
**Date:** 2025-12-01

---

## 1. Current site context (findings)

### 1.1 Stack

| Layer | Technology | Notes |
|-------|------------|--------|
| Frontend | Next.js 16 (App Router), React 18, TypeScript | Deployed on **Vercel**; almost all pages are `'use client'` |
| Styling | SCSS modules + `globals.scss` CSS variables | Gold jewelry brand palette |
| i18n | Custom `LanguageContext` (`eng` / `rus` / `srb`) + `translations.ts` | No locale-prefixed URLs; CMS fields via `getLocalizedField` |
| API / data | PocketBase **v0.31.0** on **Fly.io** | Client: `frontend/src/lib/pocketbase.ts` → `NEXT_PUBLIC_POCKETBASE_URL` |
| Email today | **None** in app code | Contacts page: `mailto:` + `registry` values only |

### 1.2 Layout & navigation

- **Root layout** (`frontend/src/app/layout.tsx`): `LanguageProvider` only — **no global header/footer**.
- **Navbar** is imported on each page manually; sticky white bar, gold-accent logo frame, z-index `100`.
- **No site-wide footer** — only small footers inside cards (e.g. `ProductListCard`).
- **Mobile nav** already implements overlay + sidebar + Escape + `body` scroll lock (`Navbar`) — good reference for the inquiry modal.

### 1.3 Visual language (reuse in UI)

From `frontend/src/app/globals.scss`:

- Primary / accent gold: `#c1a549`, `#c0a448`
- Text: `#6d6c6c` (body), `#222222` (headings), `#999999` (secondary)
- Backgrounds: `#fafafa`, `#ffffff`, borders `#f5f5f5`
- Error: `#e74c3c`
- Body font: system UI stack; product/home headings sometimes **Georgia**

Buttons/links elsewhere: understated text links and bordered logo; no shared `Button` component — new inquiry CTAs should use **gold outline or filled gold** on white, consistent with logo border (`var(--color-accent)`).

### 1.4 Product pages

- Route: `/product/[id]` where `[id]` is **slug from English `title`** (`nameToSlug`).
- Layout: `Navbar` → back link → grid: `ProductImageGallery` | `ProductInfo` + `ProductMeta`.
- **No purchase or contact CTA** on product detail today — natural place for a contextual inquiry button.

### 1.5 Backend gaps

- `backend/pb_hooks/main.pb.js` is a **stub**; Fly `Dockerfile` does **not** copy `pb_hooks` (hooks inactive in prod).
- No `inquiries` collection in `pb_schema.json`.
- No Next.js `app/api/*` routes yet.

---

## 2. Product goals (requirements)

1. Visitor can open an **inquiry form** from **any page**.
2. On **product pages**, show an additional **in-flow button** (static, not floating) with copy like “Inquiry about this product”.
3. Submitted data is emailed to **`u.baukina@gmail.com`**, including:
   - Page URL / path
   - If product-related: product title, slug, PocketBase id (optional but useful), price
   - UI language (`eng` / `rus` / `srb`)
4. Form fields:
   - **Name** — optional
   - **Preferred contact channel** — one of: Email, Phone, Instagram, WhatsApp, Telegram
   - **Contact detail** — value for the chosen channel
   - **Message** — recommended (short free text); not in original ask but expected for inquiries
5. **Validate** contact detail when channel is Email or Phone (client + server).
6. Copy in **English, Serbian, Russian** via `translations.ts`.

---

## 3. UX & placement recommendation

### 3.1 Two entry points (hybrid — matches your intent)

```mermaid
flowchart LR
  subgraph global [All pages]
    FAB[Floating inquiry control]
    NavOptional[Optional: nav text link]
  end
  subgraph product [Product page only]
    Inline[Button under ProductInfo]
  end
  FAB --> Modal[Inquiry modal]
  NavOptional --> Modal
  Inline --> Modal
```

| Entry | Placement | Behavior |
|-------|-----------|----------|
| **Global floating control** | Fixed `bottom: 24px; right: 24px`; z-index `90` (below nav overlay `100+`, above content) | Short label or icon + label on larger breakpoints; opens modal with **generic** context (current pathname + document title) |
| **Product inline CTA** | Inside `detailsWrapper` on product page, below `ProductInfo` (above or below `ProductMeta`) | Full-width or aligned with price block; label from `translations.inquiry.aboutThisProduct`; opens **same modal** with **product context** pre-filled (read-only summary in modal header) |

**Why not only header/footer?**

- Header is already dense; another nav item competes with Catalogue / Contacts.
- There is **no footer** — adding a global footer only for inquiry is a large layout change.
- A **corner FAB** is visible on all pages without editing every `page.tsx`.

**Why not only FAB on product pages?**

- Jewelry shoppers expect a clear CTA next to price/description; inline button improves conversion and matches “static on product page”.

**Optional later:** add “Inquiry” next to “Contacts” in `Navbar` that calls `openInquiry()` — same modal, zero new UI patterns.

### 3.2 Modal UX

Mirror `Navbar` overlay patterns:

- Semi-transparent backdrop (`rgba(0,0,0,0.4)`)
- Centered panel: white, max-width ~480px, padding 24–32px, subtle shadow
- Close: X button, backdrop click, **Escape**
- Lock `document.body.style.overflow` while open
- Focus trap (first field on open; basic `aria-modal`, `role="dialog"`, labelled title)
- States: idle → submitting → success (thank you + close) / error (inline message, retry)

### 3.3 Form UX

1. **Read-only context block** (top of modal):  
   - Generic: “From: /catalogue” (localized)  
   - Product: product title + price + link to `/product/{slug}`
2. **Name** — text input, optional
3. **Contact method** — radio group or segmented control (5 options)
4. **Contact detail** — single input; **placeholder and input type change** with method:
   - Email → `type="email"`, pattern / RFC5322-lite
   - Phone → `type="tel"`, E.164-ish or loose international (`+`, digits, spaces)
   - Instagram → `@handle` or profile URL (no strict validation)
   - WhatsApp / Telegram → phone or username (light validation)
5. **Message** — `textarea`, optional but encouraged (max length e.g. 2000)
6. **Honeypot** — hidden field `website` (must stay empty)
7. **Submit** — primary gold button; disabled while invalid/submitting

### 3.4 Accessibility & mobile

- FAB minimum touch target 44×44px
- On small viewports, modal becomes full-height sheet or `max-height: 90vh` with internal scroll
- Do not cover language switcher critically; FAB on right is usually fine

---

## 4. Frontend architecture

### 4.1 New components (kebab-case folders per project rules)

| Component | Path | Responsibility |
|-----------|------|----------------|
| `inquiry-provider` | `frontend/src/components/inquiry-provider/index.tsx` | React context: `openInquiry(override?: InquiryContext)`, `closeInquiry`, current context |
| `inquiry-modal` | `frontend/src/components/inquiry-modal/index.tsx` | Dialog shell + form + submit |
| `inquiry-fab` | `frontend/src/components/inquiry-fab/index.tsx` | Global floating trigger |
| `inquiry-product-cta` | `frontend/src/components/inquiry-product-cta/index.tsx` | Inline button; accepts `InquiryContext` |

Shared types/helpers:

- `frontend/src/lib/inquiryTypes.ts` — `InquiryContext`, `ContactMethod`, payload types
- `frontend/src/lib/inquiryValidation.ts` — `validateEmail`, `validatePhone`, `validatePayload`

### 4.2 Wiring (minimal page churn)

**Preferred:** client wrapper in root layout so FAB + modal exist once:

```tsx
// frontend/src/app/layout.tsx (conceptual)
<LanguageProvider>
  <InquiryProvider>
    {children}
    <InquiryFab />
    <InquiryModal />
  </InquiryProvider>
</LanguageProvider>
```

Because `layout.tsx` is a Server Component, extract **`inquiry-shell`** client component that wraps children + FAB + modal.

**Product page** (`frontend/src/app/product/[id]/page.tsx`): render `<InquiryProductCta context={{...}} />` when product is loaded.

**Context payload example:**

```ts
type InquiryContext = {
  pagePath: string;           // from usePathname()
  pageLabel?: string;         // human page name (localized)
  productId?: string;
  productSlug?: string;
  productTitle?: string;      // localized title shown in email
  productTitleEn?: string;    // stable slug source
  productPrice?: number;
  language: Language;
};
```

`InquiryProvider` merges override context when opening from product CTA; otherwise builds context from `usePathname()` + `useLanguage()`.

### 4.3 i18n

Add `translations.inquiry` in `frontend/src/lib/translations.ts`:

- `fabLabel`, `title`, `aboutThisProduct`, `name`, `nameOptional`, `contactMethod`, methods (`email`, `phone`, …), `contactDetail`, `message`, `submit`, `success`, `error`, validation errors, `fromPage`, `aboutProduct`

Use `t(..., language)` everywhere; email body can include **English section headers** plus user content as entered (language field separate).

### 4.4 API call from client

```ts
await fetch('/api/inquiry', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});
```

Do **not** call PocketBase from the browser for mail send (would require exposing secrets or anonymous create rules).

---

## 5. Backend / sender architecture

### 5.1 Recommended: Next.js Route Handler on Vercel

**Why:** Email is triggered from the public website (Vercel); no Fly/PocketBase deploy changes; no PB hook enablement; secrets stay server-side on Vercel.

| Item | Detail |
|------|--------|
| Route | `frontend/src/app/api/inquiry/route.ts` |
| Method | `POST` only |
| Auth | None (public); protect with rate limit + honeypot |
| Mail | **Resend** (recommended) or **Nodemailer + SMTP** (e.g. Gmail App Password) |

**Environment variables (Vercel, server-only — not `NEXT_PUBLIC_*`):**

| Variable | Purpose |
|----------|---------|
| `INQUIRY_TO_EMAIL` | Default `u.baukina@gmail.com` |
| `INQUIRY_FROM_EMAIL` | Verified sender (Resend domain or SMTP mailbox) |
| `RESEND_API_KEY` | If using Resend |
| Or `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `SMTP_PORT` | If using Nodemailer |

**Email content (plain text + simple HTML):**

- Subject: `[Bau Inquiry] {Product title or Page path} — {contact method}`
- Body fields: timestamp (UTC), language, page URL (absolute: use `NEXT_PUBLIC_SITE_URL` or derive from `Origin`/`Referer`), product block if present, name, method, contact detail, message, user-agent (optional)

**Server-side validation:** duplicate rules from `inquiryValidation.ts` (share types; copy minimal validation or import into route if structured as shared package — for simplicity, duplicate small validators in route or move validators to `frontend/src/lib` imported by route).

**Rate limiting:** simple in-memory per IP (weak on serverless) → better: **Upstash Redis** or Vercel KV, or at minimum **Resend** + honeypot + max body size. MVP: check `Origin`/`Referer` host allowlist + honeypot + 10 req/hour/IP via KV if available.

### 5.2 Alternative: PocketBase custom route (Fly)

Use if you want **all server logic on Fly** next to PB.

1. Implement `routerAdd("POST", "/api/bau/inquiry", ...)` in `backend/pb_hooks/main.pb.js`.
2. Send mail via `$app.newMailClient().send(...)` after **SMTP configured in PocketBase Admin** (prod).
3. **Uncomment** `COPY ./pb_hooks /pb/pb_hooks` in `backend/Dockerfile` and redeploy Fly.
4. Frontend: `fetch(\`${NEXT_PUBLIC_POCKETBASE_URL}/api/bau/inquiry\`, ...)`.

**Pros:** Single API host; optional persist to new `inquiries` collection.  
**Cons:** Prod hooks currently off; SMTP secrets in PB admin, not in git; CORS must allow Vercel origin on custom route.

### 5.3 Optional persistence (PocketBase)

Not required for MVP email. If added later:

- New collection `inquiries` in `pb_schema.json` (v0.31.0-compatible): `name`, `contact_method`, `contact_value`, `message`, `page_path`, `product_id` (relation optional), `language`, `created`
- `createRule`: **do not** open public create without spam controls; prefer server-only create from Route Handler using admin token **or** hook after custom route insert

Backward compatibility: new collection only; no changes to existing collections.

### 5.4 Registry override

Optionally read `inquiry_to_email` from `registry` in the API route (admin-configurable) with fallback to `u.baukina@gmail.com`. Contacts page already loads `contact_email` from registry — aligning keys reduces drift.

---

## 6. Validation rules

| Channel | Client | Server |
|---------|--------|--------|
| Email | Non-empty; regex / `type=email` | Same + max length 254 |
| Phone | Non-empty; allow `+`, digits, spaces, `()`; min ~8 digits | Strip non-digits; min/max length |
| Instagram | Non-empty; trim `@` | Max length |
| WhatsApp | Non-empty | Same as phone **or** username (document choice: **phone preferred**) |
| Telegram | Non-empty | `@username` or phone; max length |

Name: max 120 chars if provided. Message: max 2000 chars.

---

## 7. Security & abuse

- Honeypot field (discard if filled)
- JSON body size limit (e.g. 8 KB)
- Validate `Content-Type: application/json`
- Do not echo secrets in errors; log server-side in English
- Optional: Turnstile/reCAPTCHA if spam appears (not MVP)
- CORS: N/A for same-origin Next API route

---

## 8. Implementation phases

### Phase 1 — MVP (UI + email)

1. `inquiryTypes`, `inquiryValidation`, `translations.inquiry`
2. `inquiry-provider`, `inquiry-modal`, `inquiry-fab`, `inquiry-shell` in layout
3. `inquiry-product-cta` on product page
4. `POST /api/inquiry` + Resend (or SMTP)
5. Vercel env vars + manual test to `u.baukina@gmail.com`

### Phase 2 — Polish

1. Navbar “Inquiry” link (optional)
2. Contacts page secondary link “Send inquiry” opening modal
3. Stronger rate limiting (KV)
4. `registry.inquiry_to_email` support

### Phase 3 — Optional ops

1. PB `inquiries` collection + admin list
2. Migrate sender to PB hook if desired

---

## 9. Files to touch (checklist)

### New

- `docs/inquiry-feature-plan.md` (this file)
- `frontend/src/components/inquiry-provider/`
- `frontend/src/components/inquiry-modal/`
- `frontend/src/components/inquiry-fab/`
- `frontend/src/components/inquiry-product-cta/`
- `frontend/src/components/inquiry-shell/`
- `frontend/src/lib/inquiryTypes.ts`
- `frontend/src/lib/inquiryValidation.ts`
- `frontend/src/app/api/inquiry/route.ts`

### Modified

- `frontend/src/app/layout.tsx` — wrap with `InquiryShell`
- `frontend/src/app/product/[id]/page.tsx` — product CTA + context
- `frontend/src/lib/translations.ts` — `inquiry` strings (eng/rus/srb)
- `.env.example` (create if missing) — document server env vars for local dev
- `README.md` — short “Inquiry API env” section

### Backend (only if Option B)

- `backend/pb_hooks/main.pb.js`
- `backend/Dockerfile`
- `backend/pb_schema.json` (if persisting inquiries)

---

## 10. Local development & testing

1. Add `frontend/.env.local`: `RESEND_API_KEY`, `INQUIRY_TO_EMAIL=u.baukina@gmail.com`, `INQUIRY_FROM_EMAIL=...`, `NEXT_PUBLIC_SITE_URL=http://localhost:3000`
2. Run `npm run dev` in `frontend`
3. Open product + catalogue; submit test inquiry
4. Verify email sections: page path, product block, contact method, language
5. Test all three languages via language switcher
6. Test invalid email/phone blocked client-side and server-side

---

## 11. Decision summary

| Topic | Recommendation |
|-------|----------------|
| Global trigger | **Floating FAB** (bottom-right), mounted once via layout shell |
| Product trigger | **Inline button** in product detail column |
| Modal | New component styled with existing CSS variables; behavior like Navbar overlay |
| Sender | **Next.js `/api/inquiry` on Vercel** + Resend/SMTP |
| Recipient | `u.baukina@gmail.com` (env override + optional `registry` later) |
| Data API | No PocketBase changes for MVP |

This keeps the diff focused, matches current architecture (client-heavy Next app + PB for catalogue only), and delivers the email workflow without unblocking PocketBase hooks on Fly first.