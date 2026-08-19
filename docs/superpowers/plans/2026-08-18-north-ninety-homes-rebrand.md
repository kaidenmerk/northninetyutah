# North Ninety Homes Rebrand Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand the site from Akamai Builds to North Ninety Homes, repositioning from outdoor construction back to custom home building, and remove all Akamai-owned imagery.

**Architecture:** `frontend/src/lib/site.ts` is the single source of truth for brand, contact, navigation, services, process, and portfolio data. Rewriting it drives most of the change; the page files then need their inline Akamai copy replaced and their imports updated. The `/outdoor-construction` route is deleted outright.

**Tech Stack:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, lucide-react, Bun.

**Verification model:** This project has no test framework and the spec forbids adding infrastructure. Verification is therefore `bun run lint`, `bun run build`, `rg` source audits, and browser QA. Each task ends with a check that can actually fail.

**Working directory:** All commands run from `frontend/` unless stated otherwise.

---

## File Structure

- **Modify** `frontend/src/lib/site.ts` — full rewrite. Brand constants, contact, navigation, images, services, process, portfolio.
- **Delete** `frontend/src/app/outdoor-construction/page.tsx` and its directory.
- **Modify** `frontend/next.config.js` — drop the `static.wixstatic.com` remote pattern.
- **Modify** `frontend/src/app/layout.tsx` — site metadata.
- **Modify** `frontend/src/components/Header.tsx` — logo image replaces text wordmark.
- **Modify** `frontend/src/components/Footer.tsx` — copy only; structure unchanged.
- **Modify** `frontend/src/app/page.tsx` — homepage copy, icon array, hero imagery.
- **Modify** `frontend/src/app/about/page.tsx` — full copy rewrite.
- **Modify** `frontend/src/app/services/page.tsx` — copy and CTA label logic.
- **Modify** `frontend/src/app/portfolio/page.tsx` — metadata and proof-section copy.
- **Modify** `frontend/src/app/portfolio/magnolia-hill/page.tsx` — three Akamai strings.
- **Modify** `frontend/src/app/portfolio/radcliff-place/page.tsx` — three Akamai strings.
- **Modify** `frontend/src/app/contact/page.tsx` — form options and FAQ copy.
- **Modify** `frontend/src/app/privacy/page.tsx` — metadata only.
- **Modify** `frontend/package.json` — name and description.
- **Modify** `README.md`, `QUICKSTART.md` (repo root) — brand and page list.

**Known-safe facts established before planning** (do not re-derive):
- `brand.legalName` and `brand.tagline` are referenced nowhere outside `site.ts`. Removing `legalName` breaks no consumer.
- `frontend/src/app/portfolio/page.tsx` already guards `year` and `href` with `'href' in project &&`, so a portfolio entry without an `href` renders without a link. Grove Creek Lane relies on this.
- `frontend/netlify.toml` needs no change and is out of scope.

---

## Task 1: Rewrite the Content Layer

**Files:**
- Modify: `frontend/src/lib/site.ts` (full rewrite)

- [ ] **Step 1: Replace the entire contents of `frontend/src/lib/site.ts`**

The `images` export (Wix/Akamai) is gone entirely. `northNinetyImages` URLs are unchanged — only alt text and structure around them change.

```ts
export const brand = {
  name: 'North Ninety Homes',
  tagline: 'Custom homes, renovations, and remodels for Utah County and the Wasatch Front.',
  mission:
    'Build custom homes and renovations with careful planning, hands-on craftsmanship, clear communication, and details that hold up long after the final walkthrough.',
}

export const contact = {
  phoneDisplay: '208.280.2046',
  phoneHref: '+12082802046',
  email: 'info@northninetyhomes.com',
  area: 'Utah County and the Wasatch Front',
}

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
]

export const northNinetyImages = {
  magnoliaExterior:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/33078203-f7dd-400a-aac7-827bc01f632d/North+Ninety+custom+homes+%287%29.png?format=1500w',
  magnoliaBedroom:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/0ecaf66a-c001-49af-9135-232d7510d8f8/9-web-or-mls-174+E+Grove+Creek+Ln-9.jpg?format=1500w',
  magnoliaLiving:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/2ad91bf8-8215-46ec-85d5-f750103570c8/20-web-or-mls-174+E+Grove+Creek+Ln-20.jpg?format=1500w',
  magnoliaKitchen:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/2fd9485f-8970-4014-aa3f-09fdc45992d1/24-web-or-mls-174+E+Grove+Creek+Ln-24.jpg?format=1500w',
  magnoliaBath:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/0f340762-a87a-4f53-a236-824330274d0f/32-web-or-mls-174+E+Grove+Creek+Ln-32.jpg?format=1500w',
  groveExterior:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/c90a84e8-c10d-493d-acd2-18575b2f7991/1-web-or-mls-174+E+Grove+Creek+Ln-1.jpg?format=1500w',
  groveKitchen:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/f15e70e9-9fd9-4ba1-b072-547ce721ecab/21-web-or-mls-174+E+Grove+Creek+Ln-21.jpg?format=1500w',
  radcliffLiving:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/29e5cef3-1d20-4180-8204-0c25927107bf/1-web-or-mls-1946+N+Radcliffe+Pl-1.jpg?format=1500w',
  radcliffPorch:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/53241d78-ac15-4e77-9a08-ae36cb33b638/27-web-or-mls-1946+N+Radcliffe+Pl-27.jpg?format=1500w',
  radcliffKitchen:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/0e77e5b1-0890-4701-9229-c8c507006ffa/24-web-or-mls-1946+N+Radcliffe+Pl-24.jpg?format=1500w',
  radcliffBedroom:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/15c24152-19aa-46f7-a2f4-1f09cc0575d4/10-web-or-mls-1946+N+Radcliffe+Pl-10.jpg?format=1500w',
  radcliffBath:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/1323d9f0-a182-4b49-9357-5f4d653c54fa/32-web-or-mls-1946+N+Radcliffe+Pl-32.jpg?format=1500w',
}

export const projectGalleries = {
  magnoliaHill: [
    { src: northNinetyImages.magnoliaExterior, alt: 'Magnolia Hill exterior view' },
    { src: northNinetyImages.magnoliaLiving, alt: 'Magnolia Hill open living area' },
    { src: northNinetyImages.magnoliaKitchen, alt: 'Magnolia Hill kitchen detail' },
    { src: northNinetyImages.magnoliaBedroom, alt: 'Magnolia Hill bedroom' },
    { src: northNinetyImages.magnoliaBath, alt: 'Magnolia Hill bathroom' },
  ],
  radcliffPlace: [
    { src: northNinetyImages.radcliffLiving, alt: 'Radcliff Place open living and kitchen area' },
    { src: northNinetyImages.radcliffKitchen, alt: 'Radcliff Place kitchen detail' },
    { src: northNinetyImages.radcliffPorch, alt: 'Radcliff Place covered porch' },
    { src: northNinetyImages.radcliffBedroom, alt: 'Radcliff Place bedroom' },
    { src: northNinetyImages.radcliffBath, alt: 'Radcliff Place bathroom' },
  ],
}

export const serviceCards = [
  {
    title: 'Custom Home Builds',
    description:
      'Modern homes built from the ground up around your lot, your family, and the way you actually live.',
    details: ['Full project planning', 'Modern design direction', 'Quality construction oversight'],
    image: northNinetyImages.magnoliaExterior,
    alt: 'A North Ninety Homes custom home exterior',
    href: '/services',
  },
  {
    title: 'Whole Home Renovations',
    description:
      'Complete renovation work that modernizes an existing home while respecting what already works about it.',
    details: ['Structural and layout improvements', 'Updated finishes and systems', 'Phased project coordination'],
    image: northNinetyImages.groveExterior,
    alt: 'A North Ninety Homes whole-home renovation exterior',
    href: '/services',
  },
  {
    title: 'Kitchen & Bathroom Remodels',
    description:
      'High-impact remodels for the most-used rooms in the house, built for daily function and durable finish quality.',
    details: ['Layout optimization', 'Cabinetry and finish planning', 'Fixture, tile, and storage details'],
    image: northNinetyImages.magnoliaKitchen,
    alt: 'A North Ninety Homes kitchen remodel',
    href: '/services',
  },
  {
    title: 'Project Management',
    description:
      'Practical oversight from early planning through construction, scheduling, and the final walkthrough.',
    details: ['Timeline management', 'Budget awareness', 'Contractor and trade coordination'],
    image: northNinetyImages.radcliffLiving,
    alt: 'A North Ninety Homes project interior',
    href: '/services',
  },
]

export const process = [
  {
    step: '1',
    title: 'Consultation',
    description: 'We talk through the property, the budget, the must-haves, and whether the project is a good fit both ways.',
  },
  {
    step: '2',
    title: 'Design & Planning',
    description: 'We shape a plan that fits the lot, the layout, and the way you want the finished home to work.',
  },
  {
    step: '3',
    title: 'Pre-Construction',
    description: 'Permitting, engineering, expectations, schedule, and site prep are aligned before framing starts.',
  },
  {
    step: '4',
    title: 'Build & Walkthrough',
    description: 'We coordinate the trades, keep communication clear, and walk the finished home before handoff.',
  },
]

export const portfolioCategories = [
  {
    title: 'Magnolia Hill',
    category: 'Custom Home',
    description: 'A modern custom home with timeless appeal, open living, and refined finish details.',
    year: '2024',
    href: '/portfolio/magnolia-hill',
    image: northNinetyImages.magnoliaExterior,
    alt: 'Magnolia Hill custom home exterior',
  },
  {
    title: 'Radcliff Place',
    category: 'Strategic Remodel',
    description: 'A connected, modern living-space remodel carried forward as a coming-soon portfolio project.',
    year: 'Coming Soon',
    href: '/portfolio/radcliff-place',
    image: northNinetyImages.radcliffLiving,
    alt: 'Radcliff Place living space',
  },
  {
    title: 'Grove Creek Lane',
    category: 'Whole Home Renovation',
    description: 'A renovation centered on a contemporary kitchen, updated baths, and cohesive living spaces.',
    year: '2023',
    image: northNinetyImages.groveExterior,
    alt: 'Grove Creek Lane exterior',
  },
]
```

- [ ] **Step 2: Confirm the Akamai exports are gone**

Run: `rg -n "images\s*=|outdoorProcess|legalName|Akamai" src/lib/site.ts`

Expected: no output. If `images =` or `outdoorProcess` still match, the rewrite was incomplete.

- [ ] **Step 3: Confirm every consumer of the deleted exports is now broken (expected at this stage)**

Run: `rg -n "outdoorProcess|images\.(pool|backyard|kitchen|firepit|construction|poolDetail)" src/`

Expected: matches in `src/app/page.tsx`, `src/app/about/page.tsx`, and `src/app/outdoor-construction/page.tsx`. These are fixed in Tasks 2–4. Note them; do not fix them yet.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/lib/site.ts
git commit -m "Rebrand content layer to North Ninety Homes

Replace Akamai brand, contact, and service data with North Ninety Homes.
Remove the images export, which hot-linked Akamai's photography from
static.wixstatic.com, and repoint every slot at northNinetyImages."
```

---

## Task 2: Delete the Outdoor Construction Route

**Files:**
- Delete: `frontend/src/app/outdoor-construction/page.tsx` (and the containing directory)
- Modify: `frontend/next.config.js`

- [ ] **Step 1: Delete the route directory**

```bash
rm -rf frontend/src/app/outdoor-construction
```

- [ ] **Step 2: Remove the Wix remote pattern from `frontend/next.config.js`**

Replace the whole file with:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.squarespace-cdn.com',
      },
    ],
  },
}

export default nextConfig
```

- [ ] **Step 3: Confirm nothing links to the deleted route**

Run: `rg -n "outdoor-construction" frontend/src`

Expected: one remaining match, the hero CTA at `frontend/src/app/page.tsx:42`, and one conditional at `frontend/src/app/services/page.tsx:47`. Both are removed in Tasks 4 and 5. If any *other* file matches, remove that reference too.

- [ ] **Step 4: Commit**

```bash
git add -A frontend/src/app frontend/next.config.js
git commit -m "Remove outdoor construction route and Wix image host

The outdoor construction service line belongs to Akamai, not North Ninety
Homes. Drop static.wixstatic.com from remotePatterns so a stray Akamai
image URL fails loudly at build rather than rendering."
```

---

## Task 3: Rebrand the Shell

**Files:**
- Modify: `frontend/src/app/layout.tsx`
- Modify: `frontend/src/components/Header.tsx`
- Modify: `frontend/src/components/Footer.tsx`

- [ ] **Step 1: Update site metadata in `frontend/src/app/layout.tsx`**

Replace the `metadata` export with:

```ts
export const metadata: Metadata = {
  title: "North Ninety Homes | Custom Home Builder in Utah County",
  description:
    "North Ninety Homes builds custom homes, whole-home renovations, and kitchen and bathroom remodels across Utah County and the Wasatch Front.",
}
```

- [ ] **Step 2: Put the logo into `frontend/src/components/Header.tsx`**

Add `import Image from 'next/image'` and `import logo from '@/assets/northninetylogo.webp'` at the top, alongside the existing imports. Remove `brand` from the `@/lib/site` import if it is no longer used — the import line becomes:

```tsx
import { navigation } from '@/lib/site'
```

Replace the brand `<Link>` block (currently the two `<span>` wordmark) with:

```tsx
<Link href="/" className="flex items-center flex-shrink-0">
  <Image
    src={logo}
    alt="North Ninety Homes"
    priority
    className="h-10 md:h-12 w-auto"
  />
</Link>
```

The asset is 999×349 white-on-transparent, so it reads correctly on the `#09080A` header. Importing it as a static asset lets Next infer intrinsic dimensions; `h-10 md:h-12 w-auto` constrains rendered height so the header bar does not grow.

- [ ] **Step 3: Update the mission sentence in `frontend/src/components/Footer.tsx`**

No structural change. The footer already renders `{brand.name}` and `{brand.mission}` from the content layer, so Task 1 has already updated it. Verify by reading the file — if it still contains a literal "Akamai" string, remove it. Expected: no change needed.

- [ ] **Step 4: Verify the shell builds and the logo resolves**

Run: `bun run lint`

Expected: PASS. A failure naming `images` or `outdoorProcess` in `page.tsx` or `about/page.tsx` is expected at this stage and is fixed in Tasks 4–5; any failure in `Header.tsx`, `Footer.tsx`, or `layout.tsx` must be fixed now.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/app/layout.tsx frontend/src/components
git commit -m "Rebrand shell and restore the North Ninety logo

Swap the text wordmark for the existing northninetylogo.webp asset, which
had been sitting unreferenced in the repo since the initial commit."
```

---

## Task 4: Rewrite the Homepage

**Files:**
- Modify: `frontend/src/app/page.tsx`

- [ ] **Step 1: Fix the imports and the icon array**

The current icon array has seven entries for seven service cards; there are now four. Replace lines 5–8 with:

```tsx
import { brand, northNinetyImages, process, portfolioCategories, serviceCards } from '@/lib/site'
import { ArrowRight, BarChart3, Clipboard, Hammer, Home as HomeIcon } from 'lucide-react'

const serviceIcons = [HomeIcon, Hammer, Clipboard, BarChart3]
```

`Flame` is dropped from the lucide import — it was only used for the firepit card.

- [ ] **Step 2: Rewrite the hero section**

Replace the hero `<section>` (currently lines 16–48) with:

```tsx
<section className="relative text-white py-14 md:py-16 overflow-hidden">
  <Image
    src={northNinetyImages.magnoliaExterior}
    alt="A North Ninety Homes custom home exterior"
    fill
    priority
    sizes="100vw"
    className="object-cover"
  />
  <div className="absolute inset-0 bg-black/65" />
  <div className="container relative">
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase mb-4 text-gray-200">Utah County Custom Home Builder</p>
      <h1 className="text-5xl md:text-6xl font-bold mb-6">
        {brand.name} builds custom homes made to live in, not just to look at.
      </h1>
      <p className="text-xl md:text-2xl text-gray-200 mb-8">
        Careful planning. Clear communication. Details that hold up.
      </p>
      <p className="text-lg text-gray-200 mb-8 max-w-2xl">
        Custom home builds, whole-home renovations, and kitchen and bathroom remodels across Utah County and the Wasatch Front.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/contact" className="inline-flex items-center justify-center btn-primary">
          Start Your Project <ArrowRight className="ml-2" size={20} />
        </Link>
        <Link href="/portfolio" className="inline-flex items-center justify-center bg-white text-primary px-8 py-3 rounded font-semibold hover:bg-gray-100 transition">
          View Our Work
        </Link>
      </div>
    </div>
  </div>
</section>
```

The second CTA now points at `/portfolio` instead of the deleted `/outdoor-construction`.

- [ ] **Step 3: Update the services-preview intro sentence**

Replace the paragraph at line 54–56 with:

```tsx
<p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
  Custom homes, whole-home renovations, and remodels led by a hands-on builder.
</p>
```

- [ ] **Step 4: Rewrite the about-preview section**

Replace the heading, both paragraphs, the CTA label, and the image in the about-preview `<section>` (currently lines 81–107):

```tsx
<h2 className="section-title mb-6">One Builder, Start to Finish</h2>
<p className="text-gray-600 mb-6 text-lg">
  North Ninety Homes focuses on design-forward custom homes, whole-home renovations, and remodels that respect the house they start from.
</p>
<p className="text-gray-600 mb-8 text-lg">
  Every project runs through careful planning, clean execution, and a builder who stays reachable from the first meeting to the final walkthrough.
</p>
<Link href="/about" className="inline-block btn-primary">
  About North Ninety
</Link>
```

and the paired image:

```tsx
<Image
  src={northNinetyImages.magnoliaKitchen}
  alt="A North Ninety Homes kitchen"
  fill
  sizes="(min-width: 768px) 50vw, 100vw"
  className="object-cover"
/>
```

- [ ] **Step 5: Retitle the featured-work section**

Replace the heading at line 112:

```tsx
<h2 className="section-title text-center mb-12">Featured Work</h2>
```

Leave the `portfolioCategories.map` block untouched — including the `loading="eager"` prop at line 122, which is an intentional uncommitted change and must survive.

- [ ] **Step 6: Point the process section at the renamed export**

In the process section, change `outdoorProcess.map` to `process.map`. The surrounding markup is unchanged.

- [ ] **Step 7: Rewrite the closing CTA**

Replace the CTA `<section>` heading and paragraph (currently lines 171–174):

```tsx
<h2 className="text-3xl md:text-4xl font-bold mb-6">Let&apos;s Build Something Worth Living In</h2>
<p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
  Whether you are planning a custom home, a full renovation, or a kitchen and bath remodel, North Ninety Homes can help shape it and build it right.
</p>
```

- [ ] **Step 8: Verify**

Run: `bun run lint`

Expected: PASS for `page.tsx`. A remaining failure in `about/page.tsx` is expected and fixed in Task 5.

Run: `rg -n "Akamai|outdoor|pool|firepit|backyard" src/app/page.tsx`

Expected: no output.

- [ ] **Step 9: Commit**

```bash
git add frontend/src/app/page.tsx
git commit -m "Rewrite homepage for North Ninety Homes

Repoint hero and about-preview imagery at North Ninety photography, cut
the icon array from seven services to four, and replace the outdoor
construction CTA with a portfolio link."
```

---

## Task 5: Rewrite About and Services

**Files:**
- Modify: `frontend/src/app/about/page.tsx`
- Modify: `frontend/src/app/services/page.tsx`

- [ ] **Step 1: Update the About imports and metadata**

In `frontend/src/app/about/page.tsx`, change the site import to:

```tsx
import { brand, northNinetyImages } from '@/lib/site'
```

and the metadata to:

```ts
export const metadata = {
  title: 'About North Ninety Homes',
  description: 'North Ninety Homes is a custom home builder serving Utah County and the Wasatch Front, focused on craftsmanship, communication, and follow-through.',
}
```

- [ ] **Step 2: Rewrite the About hero subheading**

Replace line 21:

```tsx
<p className="text-xl text-gray-300">Custom homes, renovations, and remodels for Utah County and the Wasatch Front.</p>
```

- [ ] **Step 3: Rewrite the About story block**

Replace the heading and all three paragraphs (currently lines 30–39). Do not invent founding dates, project counts, credentials, or license numbers — none are known.

```tsx
<h2 className="section-title mb-6">Built on Planning and Follow-Through</h2>
<p className="text-lg text-gray-600 mb-6">
  North Ninety Homes builds modern custom homes, whole-home renovations, and kitchen and bathroom remodels across Utah County and the Wasatch Front.
</p>
<p className="text-lg text-gray-600 mb-6">
  The company is owned by Miller McMillen, who stays involved in the work rather than handing it off. That means one point of contact who knows the schedule, the budget, and the details of your project.
</p>
<p className="text-lg text-gray-600">
  Most construction problems are communication problems. We set expectations early, keep the project moving, and finish what we start.
</p>
```

and replace the paired image:

```tsx
<Image
  src={northNinetyImages.magnoliaLiving}
  alt="A North Ninety Homes open living area"
  fill
  sizes="(min-width: 768px) 50vw, 100vw"
  className="object-cover"
/>
```

- [ ] **Step 4: Rewrite the third About value card**

The first two value cards ("Clear Communication", and a rewritten first card) are fine in spirit but reference outdoor work. Replace the three card bodies (lines 67–86) with:

```tsx
<div className="bg-white p-8 rounded-lg shadow">
  <h3 className="text-xl font-bold mb-4">Whole-Project Thinking</h3>
  <p className="text-gray-600">
    Layout, materials, systems, and finishes all have to work together. We plan around the whole home, not isolated scopes.
  </p>
</div>

<div className="bg-white p-8 rounded-lg shadow">
  <h3 className="text-xl font-bold mb-4">Clear Communication</h3>
  <p className="text-gray-600">
    Construction should not feel mysterious. We set expectations, keep the project moving, and follow through.
  </p>
</div>

<div className="bg-white p-8 rounded-lg shadow">
  <h3 className="text-xl font-bold mb-4">Details That Last</h3>
  <p className="text-gray-600">
    The difference between a finished home and a merely complete one is in the details. We build for the years after handoff.
  </p>
</div>
```

- [ ] **Step 5: Rewrite the About closing CTA paragraph**

Replace line 96:

```tsx
<p className="text-lg text-gray-600 mb-8">
  Bring us the lot, the idea, or the problem. We will help you understand what is possible.
</p>
```

- [ ] **Step 6: Update Services metadata and hero**

In `frontend/src/app/services/page.tsx`, replace the metadata:

```ts
export const metadata = {
  title: 'Services | North Ninety Homes',
  description: 'Custom home builds, whole-home renovations, kitchen and bathroom remodels, and project management in Utah County and the Wasatch Front.',
}
```

and the hero subheading at line 22:

```tsx
<p className="text-xl text-gray-300">Custom homes, renovations, remodels, and project management for Utah County homes.</p>
```

- [ ] **Step 7: Fix the Services eyebrow label and CTA conditional**

Replace line 33:

```tsx
<p className="text-sm text-accent font-semibold mb-3">North Ninety Homes</p>
```

Every service now points at `/services`, so the outdoor conditional at lines 46–48 is dead. Replace it with a plain contact CTA:

```tsx
<Link href="/contact" className="inline-block btn-primary">
  Start a Conversation
</Link>
```

Because `service.href` is no longer read, remove `href` from the `serviceCards` entries in `frontend/src/lib/site.ts` — all four — to avoid leaving an unused field. Verify afterward with `rg -n "service\.href" src/`, expecting no output.

- [ ] **Step 8: Rewrite the Services process intro**

Replace the paragraph at lines 69–71:

```tsx
<p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
  The best projects are clear before they are loud. Whether the work is a full build or a single room, we plan, communicate, and build with that in mind.
</p>
```

- [ ] **Step 9: Verify**

Run: `bun run lint`

Expected: PASS, with no remaining errors in any file.

Run: `rg -in "akamai|outdoor|pool|firepit|backyard|hawaii|larsen|blake" src/app/about/page.tsx src/app/services/page.tsx`

Expected: no output.

- [ ] **Step 10: Commit**

```bash
git add frontend/src/app/about/page.tsx frontend/src/app/services/page.tsx frontend/src/lib/site.ts
git commit -m "Rewrite about and services pages for North Ninety Homes

Replace the Akamai origin story with North Ninety company copy naming
Miller McMillen as owner, and reduce services to the four home-building
lines. Drop the now-unread href field from serviceCards."
```

---

## Task 6: Rebrand Portfolio Pages

**Files:**
- Modify: `frontend/src/app/portfolio/page.tsx`
- Modify: `frontend/src/app/portfolio/magnolia-hill/page.tsx`
- Modify: `frontend/src/app/portfolio/radcliff-place/page.tsx`

- [ ] **Step 1: Update portfolio index metadata and hero**

In `frontend/src/app/portfolio/page.tsx`:

```ts
export const metadata = {
  title: 'Portfolio | North Ninety Homes',
  description: 'Custom homes, whole-home renovations, and remodels built by North Ninety Homes in Utah County.',
}
```

and the hero subheading at line 21:

```tsx
<p className="text-xl text-gray-300">Custom homes, whole-home renovations, and remodels across Utah County.</p>
```

- [ ] **Step 2: Rewrite the portfolio proof section**

Replace the heading and paragraph (lines 61–64):

```tsx
<h2 className="text-3xl md:text-4xl font-bold mb-6">Built Across the Details</h2>
<p className="text-lg text-gray-600 mb-8">
  North Ninety Homes works across framing, carpentry, tile, cabinetry, and finish details. That range is what lets a home feel cohesive instead of pieced together.
</p>
```

Leave the `portfolioCategories.map` block untouched. It already guards `href` with `'href' in project &&`, so Grove Creek Lane renders without a "View Project" link.

- [ ] **Step 3: Rebrand the Magnolia Hill detail page**

In `frontend/src/app/portfolio/magnolia-hill/page.tsx`, replace the three Akamai strings:

Line 9 metadata title:
```ts
  title: 'Magnolia Hill | North Ninety Homes Portfolio',
```

Line 56:
```tsx
            The project reflects how North Ninety Homes approaches a custom build, where layout, livability, materials, and indoor-outdoor connection all need to work together.
```

Line 129:
```tsx
            North Ninety Homes can help shape the plan, the finishes, the schedule, and the path from idea to final walkthrough.
```

- [ ] **Step 4: Rebrand the Radcliff Place detail page**

In `frontend/src/app/portfolio/radcliff-place/page.tsx`:

Line 9 metadata title:
```ts
  title: 'Radcliff Place | North Ninety Homes Portfolio',
```

Line 52 — the current sentence explicitly narrates the Akamai rebrand and must go entirely:
```tsx
              A connected, modern living-space remodel currently in progress. Check back for the transformation.
```

Line 88:
```tsx
            North Ninety Homes can help with full renovations, targeted remodels, and construction planning that ties the whole home together.
```

- [ ] **Step 5: Verify**

Run: `rg -in "akamai" src/app/portfolio/`

Expected: no output.

Run: `bun run lint`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add frontend/src/app/portfolio
git commit -m "Rebrand portfolio pages for North Ninety Homes"
```

---

## Task 7: Rebrand Contact and Privacy

**Files:**
- Modify: `frontend/src/app/contact/page.tsx`
- Modify: `frontend/src/app/privacy/page.tsx`

- [ ] **Step 1: Fix the contact form's static-submit notice**

In `frontend/src/app/contact/page.tsx`, replace line 81:

```tsx
                  Thanks for reaching out. This demo form is static, so please call, text, or email North Ninety Homes directly for the fastest response.
```

- [ ] **Step 2: Reduce the project-type options**

Replace the full `<option>` list (lines 134–143) with:

```tsx
                    <option value="">Select a project type</option>
                    <option value="custom-home">Custom Home Build</option>
                    <option value="whole-home-renovation">Whole Home Renovation</option>
                    <option value="kitchen-bath-remodel">Kitchen or Bath Remodel</option>
                    <option value="project-management">Project Management</option>
                    <option value="other">Other</option>
```

- [ ] **Step 3: Rewrite the three FAQ answers**

Replace line 185:
```tsx
                North Ninety Homes serves Utah County, the Wasatch Front, and surrounding communities.
```

Replace line 192:
```tsx
                Yes. Alongside ground-up custom homes, North Ninety Homes takes on whole-home renovations, kitchen and bathroom remodels, and project management for owners running their own build.
```

Replace line 199:
```tsx
                Yes. North Ninety Homes can help shape layouts, refine ideas, and think through the details before construction begins.
```

- [ ] **Step 4: Update privacy metadata**

In `frontend/src/app/privacy/page.tsx`, replace lines 7–8:

```ts
  title: 'Privacy Policy | North Ninety Homes',
  description: 'Privacy policy for North Ninety Homes.',
```

The body already renders `{brand.name}`, `{contact.email}`, and `{contact.phoneDisplay}` from the content layer, so no other change is needed. It does not reference `brand.legalName`.

- [ ] **Step 5: Verify**

Run: `rg -in "akamai|435-619|st\. george|washington county" src/app/contact/page.tsx src/app/privacy/page.tsx`

Expected: no output.

- [ ] **Step 6: Commit**

```bash
git add frontend/src/app/contact frontend/src/app/privacy
git commit -m "Rebrand contact and privacy pages for North Ninety Homes

Reduce contact form project types to the four home-building service lines."
```

---

## Task 8: Repository Metadata and Docs

**Files:**
- Modify: `frontend/package.json`
- Modify: `README.md` (repo root)
- Modify: `QUICKSTART.md` (repo root)

- [ ] **Step 1: Update `frontend/package.json`**

Change only these two fields; leave `scripts`, `dependencies`, and `devDependencies` untouched:

```json
  "name": "north-ninety-homes",
  "description": "North Ninety Homes - Utah County custom home builder website",
```

- [ ] **Step 2: Update the root `README.md`**

- Title becomes `# North Ninety Homes - Website Repository`.
- Opening line becomes: `Complete website for North Ninety Homes, a custom home builder serving Utah County and the Wasatch Front.`
- In the Pages section, delete the Outdoor Construction entry if present, and update the Services list to: Custom Home Builds, Whole Home Renovations, Kitchen & Bathroom Remodels, Project Management.
- In the About section entry, replace "North Ninety Utah" with "North Ninety Homes".
- In the Customization section, replace item 4's `Replace "North Ninety Utah" throughout with your branch name` with `Update brand strings in frontend/src/lib/site.ts`.

- [ ] **Step 3: Update `QUICKSTART.md`**

The directory name `northninetyutah/` stays as-is — renaming the repo folder is out of scope. Make two changes:

- Add a line under the `## Project Structure` heading identifying the project: `Next.js site for **North Ninety Homes**, a custom home builder in Utah County.`
- The "📚 Documentation" section lists five docs in `frontend/`. Verify each still exists with `ls frontend/*.md`; drop any list entry whose file is missing.

Then confirm neither root doc carries stale branding:

Run: `rg -in "akamai|north ninety utah" QUICKSTART.md README.md`

Expected: no output. Remove anything found.

- [ ] **Step 4: Commit**

```bash
git add frontend/package.json README.md QUICKSTART.md
git commit -m "Update package metadata and docs for North Ninety Homes"
```

---

## Task 9: Full Verification

**Files:**
- No edits unless verification reveals a defect.

- [ ] **Step 1: Lint**

Run: `bun run lint`

Expected: PASS, no warnings introduced by this work.

- [ ] **Step 2: Production build**

Run: `bun run build`

Expected: build succeeds. Inspect the printed route table: it must list `/`, `/about`, `/services`, `/portfolio`, `/portfolio/magnolia-hill`, `/portfolio/radcliff-place`, `/contact`, `/privacy` — and must **not** list `/outdoor-construction`.

- [ ] **Step 3: Source audit**

Run from the repo root:

```bash
rg -in "akamai|wixstatic|435-619|st\. george|washington county|outdoor-construction|legalName|outdoorProcess" frontend/src frontend/package.json frontend/next.config.js README.md QUICKSTART.md
```

Expected: no output. Any hit is a defect — fix it and re-run.

- [ ] **Step 4: Start the dev server**

Run: `bun run dev`

Expected: Next.js serves on a local port (default 3000).

- [ ] **Step 5: Browser QA**

Visit each route at desktop width (1440px) and mobile width (390px):

```text
/
/about
/services
/portfolio
/portfolio/magnolia-hill
/portfolio/radcliff-place
/contact
/privacy
```

Check on every page:
- The header logo renders white against the dark bar, is not stretched or distorted, and does not overflow the header at mobile width.
- The mobile menu opens and closes, and lists exactly four links.
- No image is missing or broken. Any `next/image` failure will surface as an empty box or a console error.
- No text overlaps or escapes its container; no horizontal page scroll.
- No visible "Akamai", "pool", "firepit", or "St. George" text.

Check specifically:
- Homepage hero shows a house exterior, not a pool.
- Services page lists exactly four services.
- Portfolio shows three projects; Grove Creek Lane has no "View Project" link while the other two do.
- Contact page shows `208.280.2046` and `info@northninetyhomes.com`, and the project-type dropdown has six options including the placeholder.

- [ ] **Step 6: Confirm the working tree is clean**

Run: `git status --short`

Expected: no output. The `loading="eager"` change originally uncommitted in `page.tsx` should have been carried into Task 4's commit.

- [ ] **Step 7: Report**

State plainly which checks passed and which did not, with the actual command output for anything that failed. Do not claim completion on unverified steps.

**Do not deploy.** No deployment scripts, hosting configuration, or CI belong in this plan. The deployment target is undecided and will be specified separately by the user.

---

## Self-Review

**Spec coverage:**

| Spec section | Task |
|---|---|
| brand / contact / navigation | 1 |
| images export deleted, repointed | 1, 4, 5 |
| serviceCards 7→4 | 1 |
| outdoorProcess → process | 1, 4 |
| portfolioCategories 6→3 | 1 |
| `/outdoor-construction` deleted | 2 |
| next.config.js wixstatic removed | 2 |
| layout metadata | 3 |
| Header logo | 3 |
| Footer | 3 |
| Home | 4 |
| About (incl. Miller McMillen, no fabrication) | 5 |
| Services | 5 |
| Portfolio + both detail pages | 6 |
| Contact form options | 7 |
| Privacy | 7 |
| package.json, README, QUICKSTART | 8 |
| netlify.toml unchanged | n/a — explicitly out of scope |
| lint / build / audit / browser QA | 9 |

**Placeholder scan:** No TBD, TODO, "similar to Task N", or "add error handling" steps. Every code step carries literal code.

**Type consistency:** `process` is the name used in both Task 1 (definition) and Task 4 Step 6 (consumption) — `outdoorProcess` appears only in audit greps that expect zero results. `northNinetyImages` keys used in later tasks (`magnoliaExterior`, `magnoliaKitchen`, `magnoliaLiving`, `groveExterior`, `radcliffLiving`) all exist in the Task 1 definition. `service.href` is removed in Task 5 Step 7, and no later task reads it.

**One ordering note:** Task 5 Step 7 edits `site.ts`, which Task 1 also owns. This is deliberate — the `href` field cannot be removed until the Services page stops reading it, so the two changes must land together. Task 5's commit therefore includes `site.ts`.
