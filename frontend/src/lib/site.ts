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

// Key names were verified against the actual photographs on 2026-08-18. The
// names inherited from the previous rebrand did not match their images -- the
// old `magnoliaKitchen` was a living room, `magnoliaBath` was the kitchen, and
// so on. Do not rename these without re-checking the images themselves.
export const northNinetyImages = {
  // 174 E Grove Creek Ln
  magnoliaExterior:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/33078203-f7dd-400a-aac7-827bc01f632d/North+Ninety+custom+homes+%287%29.png?format=1500w',
  magnoliaBedroom:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/0ecaf66a-c001-49af-9135-232d7510d8f8/9-web-or-mls-174+E+Grove+Creek+Ln-9.jpg?format=1500w',
  magnoliaLiving:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/2fd9485f-8970-4014-aa3f-09fdc45992d1/24-web-or-mls-174+E+Grove+Creek+Ln-24.jpg?format=1500w',
  magnoliaKitchen:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/0f340762-a87a-4f53-a236-824330274d0f/32-web-or-mls-174+E+Grove+Creek+Ln-32.jpg?format=1500w',
  magnoliaBath:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/2ad91bf8-8215-46ec-85d5-f750103570c8/20-web-or-mls-174+E+Grove+Creek+Ln-20.jpg?format=1500w',
  groveExterior:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/c90a84e8-c10d-493d-acd2-18575b2f7991/1-web-or-mls-174+E+Grove+Creek+Ln-1.jpg?format=1500w',
  groveBath:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/f15e70e9-9fd9-4ba1-b072-547ce721ecab/21-web-or-mls-174+E+Grove+Creek+Ln-21.jpg?format=1500w',
  // 1946 N Radcliffe Pl
  radcliffLiving:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/29e5cef3-1d20-4180-8204-0c25927107bf/1-web-or-mls-1946+N+Radcliffe+Pl-1.jpg?format=1500w',
  radcliffKitchen:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/15c24152-19aa-46f7-a2f4-1f09cc0575d4/10-web-or-mls-1946+N+Radcliffe+Pl-10.jpg?format=1500w',
  radcliffPorch:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/53241d78-ac15-4e77-9a08-ae36cb33b638/27-web-or-mls-1946+N+Radcliffe+Pl-27.jpg?format=1500w',
  radcliffPorchFireplace:
    'https://images.squarespace-cdn.com/content/v1/689331de72e6733062d8dbcb/0e77e5b1-0890-4701-9229-c8c507006ffa/24-web-or-mls-1946+N+Radcliffe+Pl-24.jpg?format=1500w',
  radcliffExterior:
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
    { src: northNinetyImages.radcliffLiving, alt: 'Radcliff Place open living and dining area' },
    { src: northNinetyImages.radcliffKitchen, alt: 'Radcliff Place kitchen detail' },
    { src: northNinetyImages.radcliffPorch, alt: 'Radcliff Place covered porch' },
    { src: northNinetyImages.radcliffPorchFireplace, alt: 'Radcliff Place covered porch with outdoor fireplace' },
    { src: northNinetyImages.radcliffExterior, alt: 'Radcliff Place exterior and back lawn' },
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
  },
  {
    title: 'Whole Home Renovations',
    description:
      'Complete renovation work that modernizes an existing home while respecting what already works about it.',
    details: ['Structural and layout improvements', 'Updated finishes and systems', 'Phased project coordination'],
    image: northNinetyImages.magnoliaLiving,
    alt: 'A North Ninety Homes living room with a fireplace',
  },
  {
    title: 'Kitchen & Bathroom Remodels',
    description:
      'High-impact remodels for the most-used rooms in the house, built for daily function and durable finish quality.',
    details: ['Layout optimization', 'Cabinetry and finish planning', 'Fixture, tile, and storage details'],
    image: northNinetyImages.magnoliaKitchen,
    alt: 'A North Ninety Homes kitchen remodel',
  },
  {
    title: 'Project Management',
    description:
      'Practical oversight from early planning through construction, scheduling, and the final walkthrough.',
    details: ['Timeline management', 'Budget awareness', 'Contractor and trade coordination'],
    image: northNinetyImages.radcliffLiving,
    alt: 'A North Ninety Homes open living and dining area',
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
    image: northNinetyImages.groveBath,
    alt: 'Grove Creek Lane updated bathroom',
  },
]
