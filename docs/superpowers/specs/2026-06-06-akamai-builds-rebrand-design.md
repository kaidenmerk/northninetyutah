# Akamai Builds Rebrand Design

## Context

The current repository contains a fresh Next.js 14 site for North Ninety Utah. It already has a modern, restrained visual system: black header, neutral sections, simple cards, Tailwind utility classes, and page-level routes for home, about, services, portfolio, contact, and privacy.

The source brand to merge in is akamaibuilds.com. Its current public content presents Akamai Construction as a St. George / Washington County builder focused on swimming pools, complete backyard experiences, outdoor kitchens, firepits, and general construction. The public-facing rebrand for this site will use Akamai Builds, while legal/company context may reference Akamai Construction when useful.

## Goals

- Rebrand the website from North Ninety Utah to Akamai Builds while preserving the original custom home, renovation, kitchen/bath, portfolio, and project-management content under the new brand.
- Preserve the current site's modern styling and layout language.
- Add a new Outdoor Construction page that highlights Akamai's strongest service areas: pools, outdoor kitchens, firepits, and full backyard environments.
- Incorporate the substance of akamaibuilds.com without copying its older presentation style.
- Update contact information to Akamai's current public details: 435-619-7044 and info@akamaibuilds.com.
- Add Akamai's St. George / Washington County outdoor construction positioning without removing the original broader Utah custom-construction service surface.

## Non-Goals

- Do not rebuild the visual design from scratch.
- Do not add a backend contact form integration.
- Do not build ecommerce ordering for kitchen/firepit modules.
- Do not introduce a CMS or dynamic data layer.
- Do not preserve North Ninety Utah branding in customer-facing UI, but do preserve the old site's service and portfolio substance under Akamai Builds.

## Brand Direction

The site should read as Akamai Builds: smart, skilled, craft-led construction for outdoor living and custom build work. The tone should be polished, direct, and confident. It should retain Akamai's differentiators:

- Hands-on owners/operators.
- Design and fabrication capability.
- Strong communication.
- Quality workmanship.
- Custom 3D design for backyard projects.
- Licensed B100 general contractor capability.
- Modular steel-framed outdoor kitchen and firepit systems.

## Information Architecture

Primary navigation:

- Home
- About
- Services
- Outdoor Construction
- Portfolio
- Contact

The new `/outdoor-construction` page is the main Akamai-specific expansion page. It should sit beside the general Services page rather than replace it. The Services page should become a concise overview of all service categories, while Outdoor Construction goes deeper on pools, backyards, outdoor kitchens, and firepits.

## Page Requirements

### Home

Reframe the homepage around Akamai Builds.

Hero:

- Headline should make Akamai Builds the first signal.
- Supporting copy should mention pools, outdoor kitchens, backyards, and custom construction in Southern Utah.
- CTA should route to contact and/or outdoor construction.

Service preview:

- Custom home builds.
- Whole-home renovations.
- Kitchen and bathroom remodels.
- Custom pools and backyards.
- Outdoor kitchens and firepits.
- Project planning and construction management.

About preview:

- Replace North Ninety Utah language with a concise Akamai story.
- Mention the name's Hawaii origin: smart, clever, skillful.

Featured projects:

- Keep the original custom home and remodel portfolio concepts, then add Akamai outdoor construction categories beside them.

Process:

- Use Akamai's actual process themes: consultation, design/scan/planning, permitting/pre-construction, build, walkthrough.

### About

Replace North Ninety content with Akamai's story:

- Owners/operators Larsen and Blake.
- Designers and creators who became general contractors to bring ideas to life.
- Experience in 3D design, woodwork, carpentry, fabrication, tile, masonry, concrete, and related trades.
- The Akamai name comes from Hawaii and means smart, clever, or skillful.
- Position the company against poor communication, missed details, and weak follow-through.

### Services

Update service categories to combine the original site and Akamai:

- Custom Home Builds
- Whole Home Renovations
- Kitchen and Bathroom Remodels
- Custom Pools
- Outdoor Kitchens and Firepits
- Complete Backyard Builds
- Project Management

Each service should include short detail bullets and route users toward either Outdoor Construction or Contact.

### Outdoor Construction

Create a new route at `/outdoor-construction`.

Required sections:

- Hero for "Outdoor Construction".
- Overview of complete backyard environments.
- Custom pools and backyard design, including 3D scan/design concepts.
- Outdoor kitchens, including modular steel frames, cement backer board, finish options, and custom design/build availability.
- Firepits, including standard and custom sizing.
- Process section for consultation, design, pre-construction, build, and final walkthrough.
- CTA to contact Akamai Builds.

The page should be written as a services/sales page, not a product catalog. Product pricing from the old site should not be copied into the new page.

### Portfolio

Convert portfolio content into a combined Akamai Builds portfolio:

- Magnolia Hill
- Radcliff Place
- Grove Creek Lane
- Pools and Backyards
- Outdoor Kitchens and Firepits
- General Construction

The current app has placeholder image blocks. If usable remote images from akamaibuilds.com can be safely configured and rendered, use them. If image integration is brittle, use modern placeholders with service-category labels and leave the structure ready for real photos.

### Contact

Update contact details:

- Phone: 435-619-7044
- Email: info@akamaibuilds.com
- Location: St. George / Washington County / Southern Utah

Update project type choices to match Akamai service categories:

- Custom Pool
- Outdoor Kitchen or Firepit
- Complete Backyard
- General Construction
- Other

Keep the form client-side only.

### Privacy

Replace North Ninety Utah references with Akamai Builds and akamaibuilds.com contact information.

## Components and Styling

Keep the existing component model:

- `src/components/Header.tsx`
- `src/components/Footer.tsx`
- page files under `src/app`
- global Tailwind utilities in `src/globals.css`

Use existing Tailwind colors and utility classes unless a small brand polish is needed. Avoid a one-hue palette; keep the current black, white, gray, and warm accent balance.

Header branding should not depend on the existing North Ninety logo asset. Use a clean text mark if no Akamai logo asset is already present in the repo.

## Data and Assets

No new backend data source is required.

If remote Akamai images are used, they must render successfully in Next.js and pass browser verification. If image URLs are not stable or are blocked, continue with styled placeholders and do not create broken image states.

## Error Handling

The contact form remains static and should prevent default submission. It may show no success state unless a local UI success state is intentionally added.

Navigation should remain usable on desktop and mobile. Active-route highlighting should include `/outdoor-construction`.

## Testing and Verification

Required verification:

- `bun run lint`
- `bun run build`
- Start the local dev server.
- Use the in-app browser to verify desktop and mobile views for:
  - `/`
  - `/about`
  - `/services`
  - `/outdoor-construction`
  - `/portfolio`
  - `/contact`
  - `/privacy`
- Check that no visible customer-facing North Ninety references remain.
- Check that no text overlaps or escapes containers on mobile.
- Check that navigation and CTAs point to valid routes.

## Open Decisions Resolved

- Public brand: Akamai Builds.
- Company/legal context: Akamai Construction may be referenced in body copy when useful.
- New page name and route: Outdoor Construction at `/outdoor-construction`.
- Styling approach: preserve the current modern styling and original service breadth rather than copying the existing Wix-style Akamai site or replacing the old content outright.
