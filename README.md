# Hudson Help Desk — Website

A production-ready Next.js 14 website for Hudson Help Desk, NYC IT services for small businesses.

## Stack
- **Next.js 14** (App Router)
- **Tailwind CSS** (styling)
- **Framer Motion** (animations)
- **TypeScript**

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

## Project Structure
```
hudson-help-desk/
├── app/
│   ├── globals.css       # Tailwind + global styles
│   ├── layout.tsx        # Root layout + SEO metadata
│   └── page.tsx          # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx        # Sticky nav with mobile hamburger menu
│   ├── Hero.tsx          # Hero section with animations
│   ├── FadeIn.tsx        # Reusable scroll-triggered animation wrapper
│   ├── Services.tsx      # 6-service grid
│   ├── WhyUs.tsx         # Stats + reasons section
│   ├── Reviews.tsx       # Testimonials + mid-page CTA
│   ├── Contact.tsx       # Contact form with success state
│   └── Footer.tsx        # Footer with links + service area
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Customization Checklist

Before going live, update the following:

### Contact Info
- [ ] Replace `(212) 555-0198` with your real phone number (in `Contact.tsx` and `Footer.tsx`)
- [ ] Replace `hello@hudsonhelpdesk.com` with your real email
- [ ] Update service area cities if needed

### Business Info
- [ ] Update stats in `Hero.tsx` and `WhyUs.tsx` (years in business, clients helped)
- [ ] Replace placeholder testimonials in `Reviews.tsx` with real client reviews

### Form Handling
The contact form in `Contact.tsx` currently just shows a success message. 
To actually receive submissions, integrate one of these:
- **Resend** (recommended): https://resend.com
- **Formspree**: https://formspree.io
- **Next.js API route** with Nodemailer

### SEO
- Update metadata in `app/layout.tsx` with your real domain
- Add a `public/favicon.ico`

## Deployment
Easiest deployment: **Vercel** (made by the Next.js team)
1. Push to GitHub
2. Connect repo at vercel.com
3. Deploy — zero config needed
