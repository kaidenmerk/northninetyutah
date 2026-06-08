# Akamai Builds Rebrand Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand the existing Next.js site from North Ninety Utah to Akamai Builds, preserve the current modern visual style and original custom home/remodel content, and add a dedicated Outdoor Construction page.

**Architecture:** Keep the current App Router structure and Tailwind styling. Add a small shared content module for brand, contact, services, portfolio categories, and process labels so the rebrand stays consistent across pages. Rebrand the public pages in place while keeping the original home-building/remodeling service surface and adding Akamai outdoor construction beside it.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS, lucide-react, Bun.

---

## File Structure

- Create `frontend/src/lib/site.ts`: shared Akamai Builds content constants.
- Create `frontend/src/app/outdoor-construction/page.tsx`: dedicated outdoor construction sales page.
- Modify `frontend/src/app/layout.tsx`: global metadata.
- Modify `frontend/src/components/Header.tsx`: text brand, updated nav, mobile nav.
- Modify `frontend/src/components/Footer.tsx`: Akamai mission, contact details, copyright.
- Modify `frontend/src/app/page.tsx`: Akamai homepage.
- Modify `frontend/src/app/about/page.tsx`: Akamai story.
- Modify `frontend/src/app/services/page.tsx`: Akamai service overview.
- Modify `frontend/src/app/portfolio/page.tsx`: combined custom-home, remodel, and Akamai outdoor proof page.
- Modify `frontend/src/app/contact/page.tsx`: Akamai contact info and project type options.
- Modify `frontend/src/app/privacy/page.tsx`: Akamai privacy references.
- Modify `frontend/package.json`: package name and description.
- Keep/recreate `frontend/src/app/portfolio/magnolia-hill/page.tsx`: rebranded custom-home route.
- Keep/recreate `frontend/src/app/portfolio/radcliff-place/page.tsx`: rebranded remodel route.

## Task 1: Shared Site Content

**Files:**
- Create: `frontend/src/lib/site.ts`

- [ ] **Step 1: Add shared Akamai constants**

Create `frontend/src/lib/site.ts` with:

```ts
export const brand = {
  name: 'Akamai Builds',
  legalName: 'Akamai Construction',
  tagline: 'Smart, skillful construction for Southern Utah outdoor living.',
  mission:
    'Design and build outdoor spaces and custom construction projects with sharp communication, hands-on craftsmanship, and details that hold up.',
}

export const contact = {
  phoneDisplay: '435-619-7044',
  phoneHref: '+14356197044',
  email: 'info@akamaibuilds.com',
  area: 'St. George, Washington County, and Southern Utah',
}

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/outdoor-construction', label: 'Outdoor Construction' },
  { href: '/portfolio', label: 'Portfolio' },
]

export const serviceCards = [
  {
    title: 'Custom Pools',
    description:
      'Custom pool and spa builds planned around your yard, your lifestyle, and the way Southern Utah lives outside.',
    details: ['3D yard scans and concepts', 'Shotcrete pool construction', 'Tile, coping, decking, and equipment planning'],
  },
  {
    title: 'Outdoor Kitchens & Firepits',
    description:
      'Steel-framed outdoor kitchens and fire features built for real cooking, gathering, and long-term durability.',
    details: ['Welded steel module frames', 'Cement backer board ready for finish materials', 'Custom or modular layouts'],
  },
  {
    title: 'Complete Backyard Builds',
    description:
      'Pools, kitchens, firepits, hardscape, and layout details coordinated as one full outdoor environment.',
    details: ['Backyard planning', 'Outdoor living zones', 'Owner-led construction coordination'],
  },
  {
    title: 'General Construction & Remodels',
    description:
      'Licensed B100 general contractor support for custom build work, remodels, fabrication, masonry, concrete, and finish details.',
    details: ['Custom construction', 'Remodel scopes', 'Craft-led problem solving'],
  },
]

export const outdoorProcess = [
  {
    step: '1',
    title: 'Consultation',
    description: 'We talk through the yard, the budget, the must-haves, and whether the project is a good fit both ways.',
  },
  {
    step: '2',
    title: 'Design & Planning',
    description: 'For custom backyards, we use site information and 3D thinking to shape a plan that fits the property.',
  },
  {
    step: '3',
    title: 'Pre-Construction',
    description: 'Permitting, engineering, expectations, schedule, and site prep are aligned before the yard becomes a jobsite.',
  },
  {
    step: '4',
    title: 'Build & Walkthrough',
    description: 'Akamai coordinates the work, keeps communication clear, and walks the finished space before handoff.',
  },
]

export const portfolioCategories = [
  {
    title: 'Pools & Backyards',
    category: 'Outdoor Construction',
    description: 'Custom pools, spas, decking, layout planning, and complete backyard environments.',
  },
  {
    title: 'Outdoor Kitchens & Firepits',
    category: 'Outdoor Living',
    description: 'Steel-framed kitchen modules, built-in grills, counters, firepits, and gathering spaces.',
  },
  {
    title: 'General Construction',
    category: 'Custom Build Work',
    description: 'Fabrication, masonry, concrete, remodel details, and practical construction problem solving.',
  },
]
```

- [ ] **Step 2: Verify TypeScript can import the module**

Run: `bun run lint`

Expected: lint may still report unrelated existing page content, but it should not report a missing `@/lib/site` module after the imports are added in later tasks.

## Task 2: Global Brand Shell

**Files:**
- Modify: `frontend/src/app/layout.tsx`
- Modify: `frontend/src/components/Header.tsx`
- Modify: `frontend/src/components/Footer.tsx`
- Modify: `frontend/package.json`

- [ ] **Step 1: Update package metadata**

Change `frontend/package.json` fields:

```json
{
  "name": "akamai-builds",
  "description": "Akamai Builds - Southern Utah outdoor construction and custom build website"
}
```

Keep scripts, dependencies, and devDependencies unchanged.

- [ ] **Step 2: Update global Next metadata**

Set `frontend/src/app/layout.tsx` metadata to:

```ts
export const metadata: Metadata = {
  title: "Akamai Builds | Pools, Outdoor Kitchens & Backyards",
  description:
    "Akamai Builds designs and builds custom pools, outdoor kitchens, firepits, backyards, and custom construction projects in Southern Utah.",
}
```

- [ ] **Step 3: Replace header logo with Akamai text brand and updated nav**

In `frontend/src/components/Header.tsx`, remove the `next/image` import and North Ninety logo import. Import `brand` and `navigation` from `@/lib/site`. Render a text mark:

```tsx
<Link href="/" className="flex flex-col leading-none flex-shrink-0">
  <span className="text-white text-2xl font-bold tracking-wide">{brand.name}</span>
  <span className="text-gray-400 text-xs uppercase tracking-[0.2em] mt-1">Construction</span>
</Link>
```

Render desktop and mobile navigation by mapping `navigation`, and keep the existing contact button linking to `/contact`.

- [ ] **Step 4: Update footer content**

In `frontend/src/components/Footer.tsx`, import `brand` and `contact`. Replace the mission and copyright with Akamai Builds copy and contact links using `tel:${contact.phoneHref}` and `mailto:${contact.email}`.

- [ ] **Step 5: Run lint**

Run: `bun run lint`

Expected: PASS or only actionable issues introduced by this task. Fix introduced issues before moving on.

## Task 3: Rewrite Core Pages

**Files:**
- Modify: `frontend/src/app/page.tsx`
- Modify: `frontend/src/app/about/page.tsx`
- Modify: `frontend/src/app/services/page.tsx`

- [ ] **Step 1: Rewrite homepage**

Use `brand`, `serviceCards`, `outdoorProcess`, and `portfolioCategories` from `@/lib/site`. Keep the existing section rhythm:

```tsx
<Header />
<section className="bg-gradient-to-r from-primary to-gray-800 text-white py-20 md:py-32">...</section>
<section className="py-16 md:py-24 bg-secondary">...</section>
<section className="py-16 md:py-24">...</section>
<section className="py-16 md:py-24 bg-secondary">...</section>
<section className="py-16 md:py-24">...</section>
<section className="py-16 md:py-24 bg-primary text-white">...</section>
<Footer />
```

Homepage copy must include Akamai Builds, Southern Utah, custom pools, outdoor kitchens, firepits, backyards, and licensed general construction.

- [ ] **Step 2: Rewrite about page**

Use Akamai story copy:

```tsx
<h1>About Akamai Builds</h1>
<p>Designers, creators, and licensed general contractors bringing smart, skillful construction to Southern Utah.</p>
```

Include Larsen and Blake, hands-on owners/operators, Hawaii origin of Akamai, and the emphasis on communication and follow-through.

- [ ] **Step 3: Rewrite services page**

Map `serviceCards` into the existing alternating service layout. Add CTAs to `/outdoor-construction` for outdoor services and `/contact` for consultation.

- [ ] **Step 4: Run lint**

Run: `bun run lint`

Expected: PASS.

## Task 4: Add Outdoor Construction Page

**Files:**
- Create: `frontend/src/app/outdoor-construction/page.tsx`

- [ ] **Step 1: Create page route**

Create a page with metadata:

```ts
export const metadata = {
  title: 'Outdoor Construction | Akamai Builds',
  description:
    'Custom pools, outdoor kitchens, firepits, and complete backyard construction by Akamai Builds in Southern Utah.',
}
```

- [ ] **Step 2: Add required sections**

The component must render these sections in order:

```tsx
<Header />
<section>Outdoor Construction hero</section>
<section>Complete backyard environments</section>
<section>Custom pools and 3D design</section>
<section>Outdoor kitchens and firepits</section>
<section>Outdoor construction process</section>
<section>Contact CTA</section>
<Footer />
```

Use service cards, process cards, modern placeholders, and CTA links. Do not include product pricing.

- [ ] **Step 3: Run route check**

Run: `bun run build`

Expected: build output includes `/outdoor-construction` as a generated route.

## Task 5: Portfolio, Contact, Privacy, and Stale Routes

**Files:**
- Modify: `frontend/src/app/portfolio/page.tsx`
- Modify: `frontend/src/app/contact/page.tsx`
- Modify: `frontend/src/app/privacy/page.tsx`
- Delete: `frontend/src/app/portfolio/magnolia-hill/page.tsx`
- Delete: `frontend/src/app/portfolio/radcliff-place/page.tsx`

- [ ] **Step 1: Rewrite portfolio as Akamai gallery categories**

Use `portfolioCategories`. Cards should not link to deleted project routes. Each card should show title, category, and description.

- [ ] **Step 2: Rewrite contact info and form options**

Use `contact` constants for phone, email, and area. Set project type options to:

```tsx
<option value="custom-pool">Custom Pool</option>
<option value="outdoor-kitchen-firepit">Outdoor Kitchen or Firepit</option>
<option value="complete-backyard">Complete Backyard</option>
<option value="general-construction">General Construction</option>
<option value="other">Other</option>
```

- [ ] **Step 3: Rewrite privacy references**

Replace North Ninety references with Akamai Builds. Use `info@akamaibuilds.com` and `435-619-7044`.

- [ ] **Step 4: Delete stale project detail pages**

Remove `frontend/src/app/portfolio/magnolia-hill/page.tsx` and `frontend/src/app/portfolio/radcliff-place/page.tsx`.

- [ ] **Step 5: Run search audit**

Run: `rg -n "North Ninety|northninety|miller@|208-280|Salt Lake City" frontend/src frontend/package.json`

Expected: no results.

## Task 6: Full Verification

**Files:**
- No file edits unless verification reveals a defect.

- [ ] **Step 1: Run lint**

Run: `bun run lint`

Expected: PASS.

- [ ] **Step 2: Run production build**

Run: `bun run build`

Expected: PASS.

- [ ] **Step 3: Start dev server**

Run: `bun run dev`

Expected: Next.js serves the app on a local port.

- [ ] **Step 4: Browser QA**

Use the in-app browser to verify:

```text
/
/about
/services
/outdoor-construction
/portfolio
/contact
/privacy
```

Check desktop and mobile widths. Expected: no broken routes, no obvious overflow, no stale North Ninety branding, and navigation includes Outdoor Construction.

- [ ] **Step 5: Final source audit**

Run: `rg -n "North Ninety|northninety|miller@|208-280|Salt Lake City" frontend/src frontend/package.json`

Expected: no results.

## Self-Review

- Spec coverage: Tasks cover shared brand data, shell, home, about, services, new Outdoor Construction page, portfolio, contact, privacy, stale project routes, lint, build, and browser QA.
- Placeholder scan: The plan intentionally allows styled visual placeholders if remote image integration is not reliable. It does not leave any implementation requirement unspecified.
- Type consistency: Shared constants use `brand`, `contact`, `navigation`, `serviceCards`, `outdoorProcess`, and `portfolioCategories`; all later tasks reference the same names.
