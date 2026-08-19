# North Ninety Homes Rebrand Design

## Context

The repository currently ships an Akamai Builds site: a Southern Utah outdoor-construction brand centered on pools, outdoor kitchens, firepits, and complete backyard builds. That branding was applied in the June 2026 rebrand documented in `docs/superpowers/specs/2026-06-06-akamai-builds-rebrand-design.md`.

Two facts constrain this work:

1. **No pre-Akamai code exists in git history.** Both commits (`a7897db` "initial build" and `da9d42e` "fix") already contain Akamai branding; `git show a7897db:frontend/src/lib/site.ts` returns `name: 'Akamai Builds'`. The original North Ninety Utah codebase was never committed. This rebrand is therefore a forward rewrite, not a revert, and all custom-homes copy must be written fresh.

2. **The site hot-links a competitor's photography.** Every `images.*` entry in `frontend/src/lib/site.ts` loads from `static.wixstatic.com`, which is Akamai's own Wix site. These render on the homepage, the about page, and throughout the shared content module. They must not ship under the North Ninety Homes name.

The surviving North Ninety assets are the logo (`frontend/src/assets/northninetylogo.webp`, currently unreferenced), twelve project photographs on `images.squarespace-cdn.com`, and three project names: Magnolia Hill, Radcliff Place, and Grove Creek Lane.

## Goals

- Rebrand the site from Akamai Builds to **North Ninety Homes**.
- Reposition from outdoor construction back to custom home building, whole-home renovations, kitchen and bath remodels, and project management.
- Remove all Akamai-owned imagery and replace it with North Ninety photography.
- Update contact details and service area to North Ninety's.
- Put the existing North Ninety logo into the header and footer.
- Leave the site in a state where a demo can be deployed on request.

## Non-Goals

- Do not redesign the visual system. The Tailwind palette, `globals.css`, and component structure stay as they are.
- Do not add a backend or wire up the contact form.
- Do not introduce a CMS or dynamic data layer.
- Do not create deployment scripts, hosting configuration, or CI. Deployment target is undecided and will be specified separately.
- Do not invent a legal entity name.

## Brand Direction

North Ninety Homes builds custom homes and renovations in Utah County and the Wasatch Front. Owner: **Miller McMillen**. Use they/them pronouns; do not infer otherwise.

Tone: restrained, confident, craft-focused. The existing site voice is close and should be preserved — what changes is subject matter, not register.

The logo lockup reads "NORTH NINETY / CUSTOM HOMES". Written copy uses "North Ninety Homes". The logo keeps its own descender text; this is a deliberate, approved mismatch and is not to be "fixed".

## Information Architecture

Primary navigation:

- Home
- About
- Services
- Portfolio

Contact remains a header button linking to `/contact`, as it does today. The `/outdoor-construction` route is deleted outright with no redirect.

Final route list: `/`, `/about`, `/services`, `/portfolio`, `/portfolio/magnolia-hill`, `/portfolio/radcliff-place`, `/contact`, `/privacy`.

## Content Layer

`frontend/src/lib/site.ts` is the single source of truth and stays that way.

### brand

- `name`: `North Ninety Homes`
- `legalName`: **removed.** No entity name is known; do not invent one. Every consumer of this field must be updated.
- `tagline`: custom homes, renovations, and remodels for Utah County and the Wasatch Front.
- `mission`: rewritten around home building — planning, craftsmanship, communication, and follow-through.

### contact

- `phoneDisplay`: `208.280.2046`
- `phoneHref`: `+12082802046`
- `email`: `info@northninetyhomes.com`
- `area`: `Utah County and the Wasatch Front`

### navigation

Four entries as listed under Information Architecture. The `/outdoor-construction` entry is removed.

### images

The `images` export (Wix/Akamai) is **deleted entirely**. All consumers repoint to `northNinetyImages`. Do not leave a partially-populated `images` object behind.

`northNinetyImages` and `projectGalleries` are retained unchanged, except that alt text reading "from the original North Ninety portfolio" should be simplified — under this brand the photos are simply North Ninety's own work, and the qualifier no longer makes sense.

### serviceCards

Reduced from seven entries to four:

- Custom Home Builds
- Whole Home Renovations
- Kitchen & Bathroom Remodels
- Project Management

Custom Pools, Outdoor Kitchens & Firepits, and Complete Backyard Builds are removed. Every remaining card's `href` points to `/services`; no card may reference `/outdoor-construction`. Each card's `image` and `alt` must reference a `northNinetyImages` entry.

### process

`outdoorProcess` is renamed to `process` and rewritten for a home build: consultation, design and planning, pre-construction, build and walkthrough. The step titles survive largely intact; the descriptions must drop yard, backyard, and jobsite-yard framing, and must not name Akamai.

### portfolioCategories

Reduced from six entries to three: Magnolia Hill, Radcliff Place, Grove Creek Lane. The Pools & Backyards, Outdoor Kitchens & Firepits, and General Construction entries are removed along with the Wix images they carry.

## Page Requirements

### Shell

**`frontend/src/app/layout.tsx`** — metadata title and description rewritten for North Ninety Homes, custom homes, and Utah County.

**`frontend/src/components/Header.tsx`** — replace the two-line text wordmark with `northninetylogo.webp` rendered through `next/image`. The asset is 999×349, white on transparency, and sits on the `#09080A` header background. Give it an explicit width and height, constrain its rendered height so the header bar does not grow, and set meaningful alt text. Navigation renders from the shortened `navigation` array; active-route highlighting continues to work.

**`frontend/src/components/Footer.tsx`** — keep the existing text brand name (the logo goes in the header only, to avoid two lockups on one screen), rewritten mission, `tel:` and `mailto:` links built from the `contact` constants, and an updated copyright line reading North Ninety Homes.

### Home

Rewrite around custom home building. Hero headline leads with North Ninety Homes; supporting copy covers custom homes, renovations, and remodels in Utah County. Service preview renders the four `serviceCards`. Featured projects render the three `portfolioCategories`. Process section renders the rewritten `process`. All imagery comes from `northNinetyImages`.

Preserve the uncommitted `loading="eager"` prop on the featured-project image in `page.tsx`.

### About

Replace the Akamai story entirely. Remove the Hawaii etymology, the "smart, clever, skillful" framing, and the Larsen-and-Blake ownership narrative.

New copy centers on North Ninety Homes as a custom home builder in Utah County, owned by Miller McMillen, emphasizing planning, craftsmanship, communication, and follow-through. Do not fabricate biography, founding dates, project counts, credentials, or license numbers.

### Services

Render the four `serviceCards` in the existing alternating layout. All CTAs route to `/contact`. No outdoor-construction CTAs remain.

### Portfolio

Render the three retained `portfolioCategories`. Magnolia Hill and Radcliff Place link to their detail routes; Grove Creek Lane has no detail route and must not link to one. Both detail pages are rebranded — Akamai references removed, North Ninety imagery retained.

### Contact

Use the `contact` constants for phone, email, and area. Project type options become:

- Custom Home Build
- Whole Home Renovation
- Kitchen or Bath Remodel
- Project Management
- Other

The form stays client-side only and continues to prevent default submission.

### Privacy

Replace Akamai references with North Ninety Homes and the new contact details. Any use of `brand.legalName` must be resolved, since that field is being removed.

## Configuration

**`frontend/next.config.js`** — remove the `static.wixstatic.com` remote pattern. Keep `images.squarespace-cdn.com`.

**`frontend/package.json`** — `name` becomes `north-ninety-homes`; `description` describes a Utah County custom home builder.

**Root `README.md` and `QUICKSTART.md`** — update brand references, the page list (drop Outdoor Construction), and the customization notes.

**`netlify.toml`** — unchanged. It is existing build configuration, not new deployment work.

## Error Handling

Navigation must remain usable at desktop and mobile widths. No route may link to the deleted `/outdoor-construction`. No image may fail to load: every `next/image` `src` must resolve to a host present in `remotePatterns`.

## Testing and Verification

All of the following must pass before the work is considered complete:

- `bun run lint` — clean.
- `bun run build` — succeeds, and the route list contains no `/outdoor-construction`.
- Dev server starts; browser QA at desktop and mobile widths across `/`, `/about`, `/services`, `/portfolio`, `/portfolio/magnolia-hill`, `/portfolio/radcliff-place`, `/contact`, `/privacy`.
- No broken or missing images on any page.
- No text overlap or horizontal overflow at mobile width.
- Header logo renders correctly against the dark bar and does not distort.
- Source audit returns no results:
  `rg -in "akamai|wixstatic|435-619|St\. George|Washington County|outdoor-construction|legalName" frontend/src frontend/package.json frontend/next.config.js`

## Open Items

- **Legal entity name** — unknown. `brand.legalName` is removed rather than guessed. If an entity name is provided later, reintroduce the field and use it in the footer and privacy policy.
- **Deployment target** — undecided. No deployment work is in scope.

## Decisions Resolved

- Public brand: North Ninety Homes.
- Positioning: custom homes, not outdoor construction.
- Service area: Utah County and the Wasatch Front.
- Contact: 208.280.2046, info@northninetyhomes.com.
- Owner: Miller McMillen (they/them).
- Logo: use the existing asset as-is, despite its "Custom Homes" descender.
- `/outdoor-construction`: deleted, no redirect.
- Akamai imagery: removed, not reused.
