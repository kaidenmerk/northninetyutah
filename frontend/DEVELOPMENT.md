# Development Guide - North Ninety Utah Website

## Quick Start

### First Time Setup
```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:3000 in your browser
```

## Development Workflow

### Available Scripts

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## File Organization

### Pages (Next.js App Router)
All pages are in `src/app/`. Each folder represents a route:
- `page.tsx` = the route component
- `layout.tsx` = shared layout
- `[slug]/page.tsx` = dynamic routes

### Example Structure
```
src/app/
├── page.tsx                    → / (home)
├── about/page.tsx             → /about
├── services/page.tsx          → /services
├── portfolio/page.tsx         → /portfolio
├── portfolio/magnolia-hill/page.tsx → /portfolio/magnolia-hill
└── contact/page.tsx           → /contact
```

### Components
Reusable components go in `src/components/`:
- `Header.tsx` - Main navigation
- `Footer.tsx` - Footer section

## Common Tasks

### Add a New Page
1. Create directory: `src/app/new-page/`
2. Create file: `src/app/new-page/page.tsx`
3. Import Header and Footer components
4. Add metadata for SEO
5. Add route to Header navigation

```typescript
// Example: src/app/new-page/page.tsx
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata = {
  title: 'Page Title | North Ninety Utah',
  description: 'Page description for SEO',
}

export default function NewPage() {
  return (
    <>
      <Header />
      {/* Your content here */}
      <Footer />
    </>
  )
}
```

### Add a New Portfolio Project
1. Create directory: `src/app/portfolio/project-name/`
2. Create file: `src/app/portfolio/project-name/page.tsx`
3. Add project to portfolio array in `src/app/portfolio/page.tsx`

```typescript
// Add to projects array:
{
  id: 4,
  title: 'Project Title',
  slug: 'project-slug',
  description: 'Project description',
  category: 'Category',
  year: 2024
}
```

### Update Company Information
Edit `/contact/page.tsx`:
- Phone number
- Email address
- Social media links
- Office location

Update `/footer.tsx`:
- Social media links
- Contact links

### Change Colors
Edit `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      primary: '#1a1a1a',      // Main color
      secondary: '#f5f5f5',    // Light background
      accent: '#8b7d6b',       // Accent color
    },
  },
}
```

### Add Images
1. Place images in `public/` folder
2. In components, use Next.js Image component:

```typescript
import Image from 'next/image'

export default function Example() {
  return (
    <Image
      src="/images/photo.jpg"
      alt="Description"
      width={800}
      height={600}
    />
  )
}
```

## Styling Guide

### Tailwind Classes
The project uses Tailwind CSS. Common patterns:

```typescript
// Responsive classes
className="text-sm md:text-lg lg:text-2xl"

// Flex layouts
className="flex gap-4 items-center"
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

// Buttons
className="btn-primary"    // Dark button
className="btn-secondary"  // Light button

// Sections
className="py-16 md:py-24"           // Padding
className="bg-secondary"             // Light background
className="bg-primary text-white"    // Dark with white text

// Text
className="section-title"     // Large title
className="text-accent"       // Accent color
className="text-gray-600"     // Secondary text
```

### Responsive Breakpoints
```
default (mobile)
md:      768px
lg:      1024px
```

## Component API

### Header Component
Already includes:
- Logo/brand name
- Navigation links
- Mobile menu toggle
- "Book a Call" button
- Auto-closes mobile menu on link click

### Footer Component
Already includes:
- Company mission
- Explore links (About, Services, Portfolio, Contact)
- Social media links
- Newsletter signup form
- Copyright

## Metadata (SEO)

Add to every page for better SEO:

```typescript
export const metadata = {
  title: 'Page Title | North Ninety Utah',
  description: 'Brief page description (150 chars max)',
}
```

## Forms

Contact form example pattern:

```typescript
<form onSubmit={(e) => { e.preventDefault() }}>
  <input
    type="text"
    name="fieldName"
    className="w-full px-4 py-3 border border-gray-300 rounded"
    required
  />
  <button type="submit" className="btn-primary">
    Submit
  </button>
</form>
```

Note: Currently form is presentational. Add backend integration later.

## Layout Patterns

### Hero Section
```typescript
<section className="bg-primary text-white py-20 md:py-32">
  <div className="container">
    <h1 className="text-5xl md:text-6xl font-bold mb-6">Title</h1>
    <p className="text-xl text-gray-300">Subtitle</p>
  </div>
</section>
```

### Feature Grid
```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {items.map(item => (
    <div key={item.id} className="bg-white p-8 rounded shadow">
      {/* Item content */}
    </div>
  ))}
</div>
```

### CTA Section
```typescript
<section className="py-16 md:py-24 bg-secondary">
  <div className="container text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-6">Title</h2>
    <p className="text-lg text-gray-600 mb-8">Description</p>
    <Link href="/contact" className="inline-block btn-primary">
      Button Text
    </Link>
  </div>
</section>
```

## Performance Tips

1. **Images**: Use Next.js Image component for optimization
2. **CSS**: Tailwind automatically removes unused styles in production
3. **Code Splitting**: Each page is automatically code-split
4. **Lazy Loading**: Components can use `dynamic` import for lazy loading

## Deployment

### Vercel (Recommended for Next.js)
1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically on push

### Manual Deployment
```bash
npm run build
npm start
```

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 3000
# Or use different port:
npm run dev -- -p 3001
```

### Module Not Found Errors
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

### Styling Not Applying
1. Check class names match Tailwind patterns
2. Rebuild: `npm run dev`
3. Clear browser cache

## Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Next Steps

After setup, consider:
1. ✓ Customize company information
2. ✓ Add real project images
3. ✓ Integrate contact form backend
4. ✓ Add analytics (Google Analytics)
5. ✓ Configure domain
6. ✓ Set up email service for newsletter
7. ✓ Deploy to production
