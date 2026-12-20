# ChainDrive Website: DEVELOPMENT.md

Build instructions for the official ChainDrive landing page. Read this fully before writing code. Follow the **Rules** section strictly; they are compliance requirements, not suggestions.

## 1. Goal

A fast, accessible, single-page marketing site that:

1. Links visitors to the **App Store** and **Google Play** listings.
2. Hosts a **customer service rating form** at `/rate`.
3. Shows a **live customer star rating** on the landing page, computed only from real submissions.
4. Serves legal pages (privacy, terms, cookies, accessibility; refunds only if applicable).

## 2. Stack (defaults, change only if told)

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Validation:** Zod
- **Database:** PostgreSQL via Prisma (SQLite is fine for local dev)
- **Hosting:** Vercel or any Node host
- **Testing:** Vitest (unit), Playwright (e2e), axe-core (accessibility)
- **Package manager:** pnpm

## 3. Rules (non-negotiable)

### Content

- **NO fake reviews, testimonials, user counts, awards, press logos, or partner logos.** Not even as placeholders. Do not seed the production database.
- **NO unsupported claims** ("best", "#1", "fastest", "100% secure", "trusted by thousands"). Use plain, factual copy. Put copy in `content/copy.ts` so it can be reviewed.
- **NO third-party embeds** (YouTube, maps, social feeds, chat widgets, external fonts/CDNs). Self-host fonts and images.
- Use only images we own or have a license for. Record each in `docs/assets-licences.md` (source, licence, date).
- Use only **official, unmodified** Apple and Google store badges, self-hosted in `/public/badges/`.

### Privacy

- Collect **only** the fields defined in Section 7. No phone, location, fingerprinting, or marketing opt-in.
- **No cookies or tracking scripts** at launch. Use no analytics, or a cookieless privacy-first tool. If a consent-based tool is added later, see Section 11.
- Consent checkbox is **unchecked by default** and required to submit.
- Store the consent text version and timestamp with every rating.
- Never log full IPs long-term; hash with a rotating salt, delete within 30 days.

### Accessibility (WCAG 2.2 AA)

- Every `<img>` has meaningful `alt`; decorative images use `alt=""`.
- Text contrast ≥ 4.5:1 (large text ≥ 3:1); UI components and focus rings ≥ 3:1.
- All interactive elements are keyboard operable with visible focus.
- Buttons and links have specific labels ("Submit rating", "Download on the App Store"). Never "Click here".
- Form fields have visible `<label>`s; errors are text (not colour only) and linked with `aria-describedby`.

### Rating display

- Show **average + count + "last updated" date**, labelled "Customer service rating".
- Below the minimum threshold (`MIN_RATINGS_TO_DISPLAY = 10`), show the empty-state message instead of a score.
- **Never** delete or hide a rating because it is low. Moderation applies only to spam, abuse, or personal data in comments, and is logged with a reason.
- **Do not** add `AggregateRating` JSON-LD or any ratings structured data.
- Do not mix in App Store / Play Store ratings.

## 4. Project Structure

```
chaindrive-web/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx                      # landing page
│  ├─ rate/
│  │  ├─ page.tsx                   # rating form
│  │  └─ thank-you/page.tsx
│  ├─ privacy/page.tsx
│  ├─ terms/page.tsx
│  ├─ cookies/page.tsx
│  ├─ accessibility/page.tsx
│  ├─ refunds/page.tsx              # only if ChainDrive charges directly
│  ├─ not-found.tsx
│  └─ api/
│     └─ ratings/
│        ├─ route.ts                # POST: submit
│        └─ summary/route.ts        # GET: aggregate
├─ components/
│  ├─ SiteHeader.tsx
│  ├─ SiteFooter.tsx
│  ├─ SkipLink.tsx
│  ├─ StoreBadges.tsx
│  ├─ RatingSummary.tsx
│  ├─ RatingForm.tsx
│  └─ StarInput.tsx
├─ config/
│  ├─ links.ts                      # store URLs
│  └─ business.ts                   # legal/business details
├─ content/
│  └─ copy.ts
├─ lib/
│  ├─ db.ts
│  ├─ ratings.ts                    # aggregate logic
│  ├─ validation.ts                 # zod schemas
│  └─ rateLimit.ts
├─ prisma/schema.prisma
├─ public/
│  ├─ badges/                       # official store badges
│  └─ images/
├─ docs/
│  ├─ assets-licences.md
│  └─ claims-evidence.md
├─ tests/
│  ├─ unit/
│  └─ e2e/
└─ DEVELOPMENT.md
```

## 5. Configuration (fill in real values; no guesses)

### `config/links.ts`

```ts
export const STORE_LINKS = {
  appStore: process.env.NEXT_PUBLIC_APP_STORE_URL ?? "",
  googlePlay: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? "",
} as const;
```

If a URL is empty, hide that badge rather than linking to `#`.

### `config/business.ts`

```ts
export const BUSINESS = {
  legalName: "[ChainDrive legal name]",
  registrationNumber: "[RC number]",
  address: "[registered address]",
  supportEmail: "[support email]",
  supportPhone: "[phone]",
  privacyEmail: "[privacy contact email]",
} as const;
```

Render these in the footer. Block the production build if any value still contains `[`.

### `.env.example`

```
DATABASE_URL=
NEXT_PUBLIC_APP_STORE_URL=
NEXT_PUBLIC_GOOGLE_PLAY_URL=
RATE_LIMIT_SALT=
ADMIN_TOKEN=
```

## 6. Landing Page (`app/page.tsx`)

Sections, in order:

1. **Header:** logo, nav anchors (About, Rate us). `SkipLink` is first in the DOM.
2. **Hero:** `<h1>`, one-sentence factual description, `StoreBadges`.
3. **About:** 3 to 4 factual feature blocks (copy from `content/copy.ts`).
4. **Customer rating:** `RatingSummary` + link button "Rate our customer service" → `/rate`.
5. **Get the app:** repeat `StoreBadges`.
6. **Footer:** business details, legal links, trademark notices.

Use one `<h1>`, a logical heading order, and `header` / `main` / `footer` / `nav` landmarks. Set `<html lang="en">`.

### `StoreBadges.tsx` requirements

- Alt text: `Download ChainDrive on the App Store` and `Get ChainDrive on Google Play`.
- Do not modify badge colours, proportions, or clear space.
- Links use `rel="noopener"`.

### Footer trademark notices

- "App Store is a service mark of Apple Inc."
- "Google Play and the Google Play logo are trademarks of Google LLC."

## 7. Rating Form (`/rate`)

| Field           | Type               | Required | Notes                                                                          |
| --------------- | ------------------ | -------- | ------------------------------------------------------------------------------ |
| `stars`         | 1 to 5             | Yes      | Radio group inside `<fieldset>` + `<legend>`; labels "1 star" … "5 stars".     |
| `comment`       | textarea, max 1000 | No       | Hint: "Do not include passwords, card numbers, or other sensitive info."       |
| `displayName`   | text, max 80       | No       | Used only if `publicConsent` is true.                                          |
| `email`         | email              | No       | Only for follow-up. Never required.                                            |
| `referenceId`   | text, max 64       | No       | Ticket/ride/order ID.                                                          |
| `consent`       | checkbox           | Yes      | Unchecked by default.                                                          |
| `publicConsent` | checkbox           | No       | Separate from `consent`; unchecked by default.                                 |
| `website`       | hidden honeypot    | n/a      | `aria-hidden="true"`, `tabIndex={-1}`, `autoComplete="off"`. Reject if filled. |

**Consent label text** (store as `CONSENT_TEXT_VERSION = "v1"`):

> I agree that ChainDrive may process the information I submit to review my feedback and improve customer service, as described in the Privacy Policy. If I provide my email, ChainDrive may contact me about this feedback.

Link "Privacy Policy" to `/privacy`.

### Form UX requirements

- Submit button label: **"Submit rating"**.
- On validation failure: render an error summary at the top, move focus to it, and link each error to its field.
- Disable the button while submitting and announce status via `aria-live="polite"`.
- On success: redirect to `/rate/thank-you`.
- Works without a mouse; tab order matches visual order.

### `lib/validation.ts`

```ts
import { z } from "zod";

export const ratingSchema = z.object({
  stars: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().max(1000).optional().or(z.literal("")),
  displayName: z.string().trim().max(80).optional().or(z.literal("")),
  email: z.string().trim().email().max(254).optional().or(z.literal("")),
  referenceId: z.string().trim().max(64).optional().or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please agree to continue." }),
  }),
  publicConsent: z.boolean().default(false),
  website: z.string().max(0).optional(), // honeypot
});

export type RatingInput = z.infer<typeof ratingSchema>;
```

## 8. Database (`prisma/schema.prisma`)

```prisma
model Rating {
  id                 String   @id @default(uuid())
  stars              Int
  comment            String?
  displayName        String?
  email              String?  // encrypt at rest or restrict column access
  referenceId        String?  @unique
  publicConsent      Boolean  @default(false)
  consentTextVersion String
  consentAt          DateTime
  status             RatingStatus @default(APPROVED)
  removalReason      String?
  createdAt          DateTime @default(now())

  @@index([status, createdAt])
}

enum RatingStatus {
  APPROVED
  FLAGGED
  REMOVED
}
```

Constraints:

- No seed script that inserts ratings in production. A seed file, if any, must be dev-only and guarded by `NODE_ENV !== "production"`.
- `referenceId` unique prevents duplicate ratings for the same interaction. Treat empty string as null.

## 9. API

### `POST /api/ratings`

1. Parse body with `ratingSchema`; on failure return `400` with field errors.
2. If honeypot filled, return `200` silently without saving.
3. Rate limit: 5 submissions per hour per hashed IP; return `429` on breach.
4. Save with `consentTextVersion` and `consentAt = now`.
5. Return `201 { ok: true }`.
6. Never return stored data (including email) in the response.

### `GET /api/ratings/summary`

Returns:

```json
{
  "average": 4.6,
  "count": 128,
  "distribution": { "1": 2, "2": 3, "3": 9, "4": 30, "5": 84 },
  "updatedAt": "2026-12-19T10:00:00Z",
  "display": true
}
```

`lib/ratings.ts`:

```ts
export const MIN_RATINGS_TO_DISPLAY = 10;

export function computeSummary(stars: number[]) {
  const count = stars.length;
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<
    number,
    number
  >;
  for (const s of stars) distribution[s]++;
  const average = count
    ? Math.round((stars.reduce((a, b) => a + b, 0) / count) * 10) / 10
    : 0;
  return {
    average,
    count,
    distribution,
    display: count >= MIN_RATINGS_TO_DISPLAY,
  };
}
```

Only include `status = APPROVED` ratings. Cache the summary for 15 minutes (`revalidate = 900`).

## 10. `RatingSummary` component

- If `display` is false: show "We're collecting customer ratings. Be the first to share your experience." plus the link to `/rate`. Show no stars and no number.
- If true:

```tsx
<section aria-labelledby="rating-heading">
  <h2 id="rating-heading">Customer service rating</h2>
  <p>
    <span role="img" aria-label={`Rated ${average} out of 5 stars`}>
      {/* star icons */}
    </span>{" "}
    <strong>{average}</strong> out of 5, based on <strong>{count}</strong>{" "}
    ratings
  </p>
  <p>
    <small>Last updated {formattedDate}</small>
  </p>
  <a href="/rate">Rate our customer service</a>
</section>
```

## 11. Cookies and Analytics

Default for launch: **none**. Do not add a cookie banner unless a non-essential cookie is introduced.

If analytics is added later:

- Build a consent banner with **Accept** and **Reject** buttons of equal prominence, plus **Manage preferences**.
- Load no analytics script or cookie before acceptance.
- Persist choice and date; add a "Cookie settings" link in the footer to change it.
- List every cookie (name, purpose, duration, provider) in `/cookies`.

## 12. Legal Pages

Create `/privacy`, `/terms`, `/cookies`, `/accessibility` (and `/refunds` only if ChainDrive charges directly). Use placeholder structure and clearly mark `TODO: legal review` at the top of each until final text is supplied by ChainDrive's lawyer. **Do not invent legal text and ship it as final.**

Privacy Policy must cover: controller identity and contact, data collected (rating form, server logs), purposes and lawful basis, processors (hosting, database, email), international transfers, retention, user rights (access, correction, deletion, withdrawal of consent, complaint to the regulator), security, children, cookies, effective date.

Link the Privacy Policy URL in both App Store Connect and Google Play Console.

## 13. Security

- HTTPS only; HSTS header.
- Content-Security-Policy that blocks third-party scripts (`default-src 'self'`).
- Escape/encode comments on output; never use `dangerouslySetInnerHTML` for user content.
- Parameterised queries only (Prisma handles this).
- No secrets in client bundles; only `NEXT_PUBLIC_*` values are public.
- Admin moderation route (if built) protected by `ADMIN_TOKEN` or proper auth + MFA; every action logged with a reason.

## 14. Data Retention Jobs

- Delete or anonymise `email` after 12 months.
- Delete ratings older than 24 months, or anonymise them.
- Purge rate-limit hashes after 30 days.
- Provide a documented process for deletion requests sent to `BUSINESS.privacyEmail`.

## 15. Testing

**Unit (Vitest)**

- `computeSummary` correctness, rounding, empty state, threshold.
- `ratingSchema` accepts valid input, rejects missing consent, bad stars, long text, filled honeypot.

**E2E (Playwright)**

- Submit rating with keyboard only.
- Submit without consent shows an error and focuses the error summary.
- Landing page shows the empty state with zero ratings and no star number.
- No cookies are set on first load (`context.cookies()` is empty).
- No network requests to third-party domains.
- Store links have valid `href` values and open the correct listings.

**Accessibility**

- Run axe-core on `/`, `/rate`, and every legal page; zero critical or serious violations.
- Manual: keyboard pass, 200% zoom, 320 px width, screen reader (NVDA or VoiceOver).

## 16. Task List (work in this order)

**Phase 1: Setup**

- [ ] Initialise Next.js + TypeScript + Tailwind + pnpm
- [ ] Add ESLint (with `jsx-a11y`), Prettier, Vitest, Playwright
- [ ] Create `config/`, `content/`, `docs/` files and `.env.example`

**Phase 2: Landing page**

- [x] Layout, `SkipLink`, header, footer with business details
- [x] Hero with `StoreBadges`
- [x] About section from `content/copy.ts`
- [x] Contrast-checked colour palette in Tailwind config

**Phase 3: Rating system**

- [ ] Prisma schema + migration
- [ ] `ratingSchema` and `computeSummary` with unit tests
- [ ] `POST /api/ratings` with rate limit and honeypot
- [ ] `GET /api/ratings/summary` with caching
- [ ] `StarInput`, `RatingForm`, thank-you page
- [ ] `RatingSummary` with empty state and threshold

**Phase 4: Legal and compliance**

- [ ] Legal page scaffolds with `TODO: legal review` banners
- [ ] Accessibility statement
- [ ] Security headers and CSP
- [ ] Retention jobs

**Phase 5: QA and launch**

- [ ] Run all tests, axe, and Lighthouse (target ≥ 90 in all four categories)
- [ ] Confirm no cookies and no third-party requests
- [ ] Confirm no placeholder values (`[`) remain in config
- [ ] Confirm the production DB has zero seeded ratings
- [ ] Paste the live Privacy Policy URL into both store consoles

## 17. Definition of Done

- All Phase tasks checked.
- All tests green; axe reports no critical or serious issues.
- No fake or placeholder reviews anywhere (code, copy, DB).
- Every claim in copy has an entry in `docs/claims-evidence.md`.
- Every image and font is listed in `docs/assets-licences.md`.
- Legal pages reviewed and approved by ChainDrive's lawyer before go-live.

## 18. Inputs Still Needed from ChainDrive

- App Store and Google Play URLs
- Legal name, registration number, address, support and privacy contacts
- Brand assets (logo, colours) with licence confirmation
- Factual product description and feature list (with evidence for each claim)
- Whether ChainDrive charges customers directly (decides if `/refunds` is needed)
- Final legal text for privacy, terms, and cookies
