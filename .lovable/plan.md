
# Best-in-Class SEO, GEO, AEO + Mobile-First UX Refactor

## Overview
Comprehensive overhaul across three pillars: (1) Search Engine Optimization, Generative Engine Optimization, and Answer Engine Optimization via structured data, semantic HTML, and rich metadata; (2) Global component architecture for consistency and reusability; (3) Mobile-first responsive refactor across all sections.

---

## 1. SEO / GEO / AEO Implementation

### 1a. index.html -- Rich Meta & Structured Data
- Add canonical URL: `<link rel="canonical" href="https://jobcastai.lovable.app/" />`
- Add `theme-color` meta tag
- Add JSON-LD structured data scripts for:
  - **Organization** schema (name, url, logo, sameAs for socials)
  - **WebSite** schema with SearchAction
  - **SoftwareApplication** schema (AI voice recruiting tool)
  - **FAQPage** schema (inject top Q&A pairs for AEO/GEO snippet capture)
- Remove `class="dark"` from `<html>` (theme is handled by `next-themes`)
- Add `lang="en"` attribute (already present)

### 1b. Create SEO Head Component (src/components/SEOHead.tsx)
- Reusable `<Helmet>`-style component using `react-helmet-async` or raw `document.head` manipulation
- Actually, since this is a Vite SPA, create a simple `usePageMeta` hook that sets `document.title` and meta description per page
- Props: `title`, `description`, `canonical`, `ogImage`, `noindex`
- Used in each page component for unique per-page metadata

### 1c. Semantic HTML Refactor (all section components)
- Replace generic `<div>` wrappers with semantic elements: `<article>`, `<section>` (already used), `<nav>`, `<header>`, `<aside>`
- Add proper heading hierarchy: single `<h1>` per page, `<h2>` for sections, `<h3>` for cards
- Add `aria-label` attributes to interactive sections
- Add `alt` text improvements on images and icons
- Add `role="navigation"` and `aria-label` to Navbar
- Add `<address>` element in Footer for contact info

### 1d. Sitemap (public/sitemap.xml)
- Static XML sitemap covering `/`, `/privacy`, `/terms`, `/cookies`
- Reference the published URL `https://jobcastai.lovable.app`

### 1e. robots.txt Update
- Add `Sitemap: https://jobcastai.lovable.app/sitemap.xml`
- Add `Host: https://jobcastai.lovable.app`
- Keep existing allow rules for social crawlers

### 1f. FAQ Section for AEO/GEO (src/components/FAQ.tsx)
- New FAQ accordion section before ContactForm
- Common questions about AI voice screening, pricing, data privacy, integration
- Matches the FAQPage JSON-LD schema for direct Answer Engine snippet capture
- Uses existing Radix accordion component

---

## 2. Global Component Architecture

### 2a. Section Wrapper Component (src/components/ui/Section.tsx)
- Reusable wrapper: accepts `id`, `className`, `background` (with/without decorative blurs), `padding` variant (default/tight/none)
- Standardizes vertical spacing (py-16 md:py-24 lg:py-32), container centering, and background orb patterns
- Replace per-component `<section className="py-24 md:py-32 relative">` patterns with `<Section>`

### 2b. Section Header Component (src/components/ui/SectionHeader.tsx)
- Reusable: accepts `eyebrow`, `title`, `highlightedText`, `description`
- Standardizes the repeated pattern of uppercase eyebrow + bold heading + gradient span + optional description
- Includes Framer Motion scroll animation built-in
- Used across HowItWorks, Features, VoiceDemo, UseCases, Testimonials, Stats, ContactForm

### 2c. Feature Card Component (src/components/ui/FeatureCard.tsx)
- Shared card for Features, HowItWorks, UseCases
- Props: `icon`, `title`, `description`, `step` (optional number label), `tagline` (optional)
- Includes glass-card styling, hover states, icon container, and consistent spacing

### 2d. CTA Button Component (src/components/ui/CTAButton.tsx)
- Two variants: `primary` (gradient bg) and `outline` (border only)
- Used in Hero CTAs, Navbar "Book a Call", ContactForm submit
- Consistent sizing, hover states, and responsive behavior

---

## 3. Mobile-First Responsive Refactor

### 3a. Layout.tsx
- Add `scroll-padding-top` for fixed navbar offset on anchor links
- Set `<main>` with proper landmark role

### 3b. Navbar.tsx -- Mobile UX Improvements
- Add ThemeToggle inside mobile menu (already done on desktop)
- Smooth slide-down animation for mobile menu with backdrop
- Close mobile menu on outside click / scroll
- Add `aria-expanded`, `aria-controls` for accessibility
- Touch-friendly tap targets (min 44px)

### 3c. Hero.tsx -- Mobile-First
- Stack layout: reduce font sizes for mobile (`text-3xl` base, `md:text-5xl`, `lg:text-7xl`)
- Full-width CTA buttons on mobile (`w-full sm:w-auto`)
- Reduce logo size on mobile
- Adjust background orb sizes for mobile (smaller, less blur)

### 3d. HowItWorks.tsx -- Mobile-First
- Single-column on mobile, 3-col on `md:`
- Add visual step connector line between cards on mobile (vertical line)
- Reduce padding on mobile cards

### 3e. Features.tsx -- Mobile-First
- Single-column on mobile, 2-col on `sm:`, 3-col on `lg:`
- Smaller icon containers on mobile
- Tighter card padding on mobile (`p-5` vs `p-7`)

### 3f. VoiceDemo.tsx -- Mobile-First
- Full-width card on mobile with reduced padding
- Smaller mic button on mobile (w-16 h-16 vs w-20 h-20)
- Transcript area with reduced min-height on mobile

### 3g. UseCases.tsx -- Mobile-First
- Single-column stack on mobile, 3-col on `md:`
- Horizontal scroll option on mobile (optional carousel)

### 3h. Testimonials.tsx -- Mobile-First
- Reduce quote text size on mobile
- Larger touch targets for navigation dots and arrows
- Swipe gesture support (already using framer-motion, add drag)

### 3i. Stats.tsx -- Mobile-First
- Stack vertically on mobile with dividers between stats
- Reduce counter font size on mobile

### 3j. ContactForm.tsx -- Mobile-First
- Single-column form fields on mobile (already using `sm:grid-cols-2`)
- Larger input touch targets (min-h-12)
- Sticky submit button at bottom on mobile (optional)

### 3k. Footer.tsx -- Mobile-First
- Stack all sections vertically on mobile (already done)
- Increase tap target sizes for legal links and social icons

---

## Technical Details

### Files Created
1. `src/components/SEOHead.tsx` -- per-page meta/title hook
2. `src/components/ui/Section.tsx` -- reusable section wrapper
3. `src/components/ui/SectionHeader.tsx` -- reusable section header with animation
4. `src/components/ui/FeatureCard.tsx` -- shared card component
5. `src/components/ui/CTAButton.tsx` -- shared CTA button
6. `src/components/FAQ.tsx` -- FAQ accordion section
7. `public/sitemap.xml` -- static sitemap

### Files Modified
1. `index.html` -- structured data (JSON-LD), canonical, theme-color, remove dark class
2. `public/robots.txt` -- add sitemap reference
3. `src/pages/Index.tsx` -- add FAQ section, use SEOHead
4. `src/pages/PrivacyPolicy.tsx` -- use SEOHead with unique meta
5. `src/pages/TermsOfService.tsx` -- use SEOHead with unique meta
6. `src/pages/CookiePolicy.tsx` -- use SEOHead with unique meta
7. `src/components/Layout.tsx` -- scroll-padding, semantic landmarks
8. `src/components/Navbar.tsx` -- ARIA attributes, mobile UX, close-on-scroll
9. `src/components/Hero.tsx` -- mobile-first sizing, semantic h1, Section/SectionHeader
10. `src/components/HowItWorks.tsx` -- refactor to global components, mobile layout
11. `src/components/Features.tsx` -- refactor to global components, mobile layout
12. `src/components/VoiceDemo.tsx` -- mobile sizing, Section wrapper
13. `src/components/UseCases.tsx` -- refactor to global components, mobile layout
14. `src/components/Testimonials.tsx` -- mobile touch targets, swipe support
15. `src/components/Stats.tsx` -- mobile stack layout, Section wrapper
16. `src/components/ContactForm.tsx` -- mobile form UX, Section wrapper
17. `src/components/Footer.tsx` -- semantic HTML, mobile tap targets

### No New Dependencies Required
- All features use existing libraries (framer-motion, radix-ui accordion, react-router-dom)
- JSON-LD is injected as raw script tags in index.html (static) and via useEffect (dynamic per-page)
