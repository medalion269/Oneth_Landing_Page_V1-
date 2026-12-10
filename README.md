# oneth landing page (oneth.ai)

The public site for oneth. Two pages (`../docs/DECISIONS.md`, L33, L36):

- **`/`**: AI for the finance work of any business (bills, payments, the bank, VAT records, the month-end). One ask, a free 20-minute call: a short form, then Calendly.
- **`/accounting-firms`**: oneth for UAE accounting and bookkeeping firms, the home page until 5 Dec 2026, kept
  with one ask, a demo request (git tag `landing-v1-accounting-firms` is that page as it was live).

It lives in `landing/` of the oneth repo, as its own app next to the firm's app (`../frontend`) and the API (`../backend`).

Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP 3 with ScrollTrigger and MotionPathPlugin (`@gsap/react`), and Geist via `next/font`.
There is no Three.js, no scroll-smoothing library and no video. Every animation is built from HTML, SVG and GSAP timelines.

## Run it

```bash
cd landing
npm install
npm run dev          # http://localhost:3000 (npx next dev -p 3100 if 3000 is taken)
```

Production:

```bash
npm run build
npm run start
```

Checks:

```bash
npm run typecheck
npm run lint
```

Requires Node 20 or newer (built and tested on Node 24).

## Brand and the app

- The name is **oneth**, lowercase in running text, through `components/Brand.tsx`. The logo (`Wordmark`) and the icon
  (`BrandMark`, `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/oneth-icon.svg`) are copied unchanged from
  the app (`../frontend/src/components/BrandMark.tsx`, `../frontend/public/`).
- Colours are the palette the app is adopting (`../docs/DECISIONS.md`, D41): blue `#033FFE` on `#F8F7F4`.
- The product scenes are drawn from the app's own screens (`../docs/DECISIONS.md`, L2) with the building blocks in
  `components/app/ui.tsx` and Inter, so the page shows what the product really does. Their wording comes from the app and
  the backend (checklist items, request titles, status chips); keep it in step when the app changes.
- "Sign in" links go to the app's `/login` at `NEXT_PUBLIC_APP_URL` (see `lib/app-url.ts` and `.env.example`). In
  development they default to http://localhost:5173; a production build without the variable hides them.

## Form submissions

`POST /api/apply` handles the home page's call requests (`enquiry`), the pilot application, the waitlist and the calculator's report requests. It validates input on the server (`lib/validation.ts`, shared with the browser) and then delivers it to the first backend it finds configured:

1. **Supabase**: set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. Inserts go through the REST API from the server only.
2. **Any JSON endpoint**: set `SUBMISSION_ENDPOINT` (and optionally `SUBMISSION_ENDPOINT_TOKEN`, sent as a bearer token).
3. **An email through Resend**: set `RESEND_API_KEY` (a "Sending access" key) and `RESEND_TO`. Each submission arrives as a plain-text email (a call request as "Call request: company (name)", with the jobs they ticked and their own words); replying answers the visitor. Until a domain is verified in Resend, `RESEND_TO` must be the address the Resend account was created with, and the sender is Resend's `onboarding@resend.dev`. After verifying `oneth.ai` in Resend, set `RESEND_FROM` (for example `oneth <pilot@oneth.ai>`). The free plan sends 100 emails a day.
4. **Nothing set: development mode.** The form still validates and responds, but nothing is stored. The success screen shows a yellow **Development mode: not saved** notice, so no one mistakes it for a real signup.

Copy `.env.example` to `.env.local` and fill in one option.

Supabase tables (the default names can be changed with `SUPABASE_PILOT_TABLE`, `SUPABASE_WAITLIST_TABLE` and `SUPABASE_ENQUIRY_TABLE`):

```sql
create table public.pilot_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  firm_name text not null,
  firm_size text not null,
  phone text not null,
  source text
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  company text not null,
  phone text,
  jobs text[] not null default '{}',
  work text,
  source text
);

create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null,
  firm_name text,
  source text
);

-- Only the server (service role) writes. Nobody can read through the public API.
alter table public.pilot_applications enable row level security;
alter table public.enquiries enable row level security;
alter table public.waitlist enable row level security;
```

The call booking after a call request uses `NEXT_PUBLIC_CALENDLY_INTRO_URL` (a 20-minute Calendly event; set it in Vercel and redeploy). Until it is set, the pilot call's event is used.

With `CALENDLY_TOKEN` (a Calendly personal access token, server-only) the form starts with that event's open times for the week (`GET /api/slots`, cached 5 minutes); a picked time opens Calendly straight at that slot, prefilled. Without it, or if Calendly refuses, the form books as before (docs/DECISIONS.md, L51).

The forms include a hidden honeypot field. Before launch, also add rate limiting at the edge (for example Vercel Firewall or Cloudflare).

## Analytics

Microsoft Clarity (heatmaps and session recordings) loads from `components/Clarity.tsx` when `NEXT_PUBLIC_CLARITY_PROJECT_ID` is set. Take the ID from clarity.microsoft.com (Settings > Overview), add it in the Vercel project for **Production only**, so local runs and previews are never recorded, and redeploy: the value is read at build time. Without it, nothing loads.

## Project structure

```
app/
  layout.tsx            fonts, metadata, structured data (Organization, WebSite)
  page.tsx              the home page's section order (components/home)
  accounting-firms/page.tsx  oneth for accounting firms: its metadata, its JSON-LD (SoftwareApplication), section order
  accounting-firms/opengraph-image.png  that page's share picture, made by scripts/og-image.mjs
  robots.ts, sitemap.ts robots.txt and sitemap.xml (canonical host: www.oneth.ai)
  opengraph-image.png   the home page's share picture for link previews (+ .alt.txt), made by scripts/og-image-home.mjs
  favicon.ico, icon.svg, apple-icon.png  the tab and home-screen icons (Next links them itself)
  manifest.ts           the web app manifest: name and the public/icon-*.png icons, made by scripts/make-icons.mjs
  not-found.tsx         the 404 page (status 404, noindex)
  globals.css           design tokens, CSS entrance animations, hero starting pose
  api/apply/route.ts    submission endpoint
  api/slots/route.ts    the call's open times from Calendly (needs CALENDLY_TOKEN; off without it)
components/home/         the home page (L33, L34; phones tidied in L35; finance work only since L36)
  HomeNav.tsx, HomeHero.tsx  top bar; headline, one button, then the desk
  Desk.tsx              the hero's picture: a trading company's finance work done by AI, checked by Sara (example, fictional); leans back and settles flat (large screens), its own one-card layout on phones
  Hours.tsx, Picks.tsx  "What eats your team's week?": jobs to tick (a two-column checklist on phones); the free call's agenda prints as a slip, a line per job; the ticks travel to the form
  Workflow.tsx          the one pinned scene: a supplier's email (and its printed tax invoice) becomes a bill that a person approves, with a price rise flagged
  Build.tsx             what we build: a bento of small examples of finance work; on phones one row to swipe
  Steps.tsx, Proof.tsx, Promises.tsx, Questions.tsx  how we work (each step with what you get), our own product (the words, then the film's first frame with a "Watch it work" button; the film opens over the page: from 1024px public/proof-film-large.mp4, made in proof-film/, kept local; on phones hero-film.mp4 from its first close-up; stills proof-film-large-poster.jpg and proof-film-poster.jpg), trust (each promise shown), questions (beside a sticky heading)
  BookCall.tsx          the call form, then the Calendly window; "Open the calendar" books without the form
  HomeTabBar.tsx, HomeFooter.tsx, home.css  the phone bottom bar (the accounting-firm page's MobileTabBar with the home page's tabs); the footer (the dunes); the page's own CSS
components/            the accounting-firm page and the shared parts
  Navbar.tsx            hides on scroll down, returns on scroll up
  Hero.tsx              word-by-word headline; the clickable app rises and fills the screen
  AccountingDashboard.tsx  the app's Overview: the desktop grid (first screen of hero-app) + compact mobile card
  hero-app/HeroApp.tsx  the hero's clickable app (desktop): the rail and Overview links switch screens
  hero-app/screens.tsx  Clients, Work, Decisions, Period close, Knowledge, Performance, Settings
  hero-app/Guide.tsx    the guided work: invite, one lit click at a time, Skip/Continue/Start over
  hero-app/DecisionScreen.tsx  a decision (invoice, card payment with the client, two-bill match)
  hero-app/ClientPhone.tsx, Toasts.tsx  the client answering; confirmations and oneth's new proposal
  hero-app/useStory.ts, usePageHold.ts, useHeroSignals.ts, spotlight.ts  story actions, page hold, scroll signals, geometry
  lib/hero-story.ts     the story's state, reducer and the counts every screen shows
  DocumentWorkflow.tsx  Prepare: invoice -> the app's Document card and decision record
  Reconciliation.tsx    Reconcile: the app's Bank lines and Ledger items cards, Needs your review panel
  ApprovalWorkflow.tsx  Review: the app's Decision screen; its decision record writes itself in, a cursor approves
  PortalScene.tsx       Client portal: the client answers and sends a photo; the firm's Communications tab updates
  app/ui.tsx            the app's building blocks (rail, top bar, cards, chips, rows, pills) for the mockups
  Features.tsx          six feature cards, supported tools, UAE data commitment
  CapacityCheck.tsx     the calculator: five questions, the results, and the PDF report for an email
  PilotForm.tsx         the demo request form (type "pilot" on the wire)
  Footer.tsx            links and legal line over dunes at sunrise (the sun and its rays rise as the page ends)
  Documents.tsx         invoice, receipt, statement and PDF mockups
  Stage.tsx             fixed-size design canvas scaled to fit (used by pinned scenes)
  Brand.tsx             the oneth name, wordmark and icon (shared with the app)
lib/
  animations.ts         every scroll timeline of the accounting-firm page, one function per section
  home-animations.ts    the home page's reveals, the desk's lean, its bill scene (Sara signs it), the steps' line and the promises turning over
  home.ts               the home page's words, jobs and its worked example (amounts and VAT in code)
  app-url.ts            where the "Sign in" links point
  capacity.ts           the calculator's arithmetic (whole minutes and dirhams, no DOM)
  capacity-pdf.ts       the calculator's one-page PDF report (pdf-lib, loaded only when asked)
  report-email.ts       the email the firm gets when someone downloads the report
  demo-data.ts          fictional companies; amounts and VAT derived in code
  site.ts               the canonical address, each page's search title and description, the intro call link (L29, L33)
  validation.ts         shared client and server validation
```

## How the motion works

- **Markup is always the final, readable state.** Timelines animate from earlier states, so visitors with reduced motion or without JavaScript still see the whole story.
- `gsap.matchMedia()` in each section has three modes:
  - **Desktop with motion** (`min-width: 1024px`): pinned, scrubbed timelines (`scrub: 1`), fully reversible.
  - **Mobile and tablet:** no pinning, simpler fade-up reveals, compact UI.
  - **Reduced motion:** no scroll animation. The desktop scenes are shown as static final frames with connectors drawn.
- The hero's load-in (staggered words, navbar, dashboard rise) is pure CSS, so it never waits on hydration. The dashboard's starting tilt is defined in CSS, and GSAP picks it up from exactly the same values.
- The footer's sunrise is CSS scroll-driven too (`view-timeline`, `.footer-scene` in `app/globals.css`): no GSAP, and the finished picture with reduced motion or without support.
- Pinned scenes are laid out on a fixed 1200 x 600 canvas (`Stage`) and scaled to fit. Connector paths are measured with layout offsets, which ignore transforms, and recalculated on every ScrollTrigger refresh.
- Only `transform`, `opacity` and SVG stroke offsets are animated. Scrolling stays native, with no scroll hijacking.

## Content rules followed

- No em dashes in copy, no hype phrases, no testimonials, no time-saving statistics.
- Integrations (Zoho Books, Xero, TallyPrime) are shown as text labels only.
- "Data stays in the UAE" is presented as a commitment, with no certifications claimed.
- All companies, people and TRNs in the demo are fictional.
