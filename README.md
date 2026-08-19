# North Ninety Homes - Website Repository

Complete website for North Ninety Homes, a custom home builder serving Utah County and the Wasatch Front.

## 📁 Repository Structure

```
northninetyutah/
├── frontend/                    # Main Next.js application
│   ├── src/
│   │   ├── app/               # Next.js pages
│   │   ├── components/        # React components
│   │   └── globals.css        # Global styles
│   ├── public/                # Static assets
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── README.md
│   └── ...
├── .git/                       # Git repository
└── README.md                   # This file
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

### Installation with Bun

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
bun install
```

3. Run the development server:
```bash
bun run dev
```

4. Open [http://localhost:3000](http://localhost:3000) to view the website

### Building for Production

```bash
bun run build
bun run start
```

## Pages

### Home (`/`)
Landing page featuring hero section, service overview, about preview, featured projects, process explanation, testimonials, and call-to-action.

### About (`/about`)
Information about North Ninety Homes, company mission, and core values.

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

1. **Update Company Information**: Edit contact details in `frontend/src/app/contact/page.tsx`
2. **Modify Colors**: Adjust Tailwind config in `frontend/tailwind.config.ts`
3. **Add Portfolio Projects**: Create new project directories in `frontend/src/app/portfolio/`
4. **Update Company Name**: Update brand strings in `frontend/src/lib/site.ts`
5. **Add Images**: Place images in `frontend/public/` folder and update references in components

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
