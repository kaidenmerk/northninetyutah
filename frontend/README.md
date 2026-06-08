# North Ninety Utah - Website

A modern, responsive website for North Ninety Utah Custom Homes - Utah Branch. This project is a recreation of the North Ninety Homes website adapted for a new branch location.

## Project Structure

```
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── about/
│   │   │   └── page.tsx       # About page
│   │   ├── services/
│   │   │   └── page.tsx       # Services page
│   │   ├── portfolio/
│   │   │   ├── page.tsx       # Portfolio listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx   # Individual project pages
│   │   ├── contact/
│   │   │   └── page.tsx       # Contact page
│   │   └── privacy/
│   │       └── page.tsx       # Privacy policy
│   ├── components/            # React components
│   │   ├── Header.tsx         # Navigation header
│   │   └── Footer.tsx         # Footer
│   └── globals.css            # Global styles
├── public/                    # Static assets
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## Features

- **Modern Design**: Clean, contemporary aesthetic with a professional layout
- **Responsive**: Fully responsive design that works on mobile, tablet, and desktop
- **Multiple Pages**:
  - Home page with hero, services preview, featured projects, process, and testimonials
  - About page with company mission and values
  - Services page with detailed descriptions of each service
  - Portfolio page showcasing completed projects
  - Individual project detail pages
  - Contact page with contact form and information
  
- **Built with**:
  - Next.js 14 (React framework)
  - TypeScript for type safety
  - Tailwind CSS for styling
  - Lucide React for icons
  - Responsive navigation with mobile menu

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) to view the website

### Building for Production

```bash
npm run build
npm start
```

## Pages

### Home (`/`)
Landing page featuring hero section, service overview, about preview, featured projects, process explanation, testimonials, and call-to-action.

### About (`/about`)
Information about North Ninety Utah, company mission, and core values.

### Services (`/services`)
Detailed descriptions of all services offered:
- Custom Home Builds
- Whole Home Renovations
- Kitchen & Bathroom Remodels
- Project Management

### Portfolio (`/portfolio`)
Showcase of completed projects with individual project pages featuring:
- Project overview and details
- Key features
- Gallery of project images
- Project specifications

### Contact (`/contact`)
Contact form and information including:
- Phone and email
- Contact form
- FAQ section
- Social media links

## Customization

To customize the site for your branch:

1. **Update Company Information**: Edit contact details in `src/app/contact/page.tsx`
2. **Modify Colors**: Adjust Tailwind config in `tailwind.config.ts`
3. **Add Portfolio Projects**: Create new project directories in `src/app/portfolio/`
4. **Update Company Name**: Replace "North Ninety Utah" throughout with your branch name
5. **Add Images**: Place images in `public/` folder and update references in components

## Future Enhancements

- [ ] Real image integration with Squarespace CDN or custom image hosting
- [ ] Dynamic project data from CMS or database
- [ ] Contact form backend integration
- [ ] Blog section for project updates
- [ ] Team member profiles
- [ ] Testimonials carousel
- [ ] Before/after image sliders for projects
- [ ] Google Maps integration for location
- [ ] Analytics integration
- [ ] Social media feeds integration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2025 North Ninety Utah. All rights reserved.

## Notes

This is a template-based recreation of the North Ninety Homes website. For placeholder images, gradient overlays are used. Replace with actual project photos in production.
