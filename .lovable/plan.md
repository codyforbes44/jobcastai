

## Make Logos Larger and More Visible

### Changes Overview

Increase the JobCastAI logo size across the site and make the "Trusted by" company names in the Testimonials section more prominent.

### 1. Navbar Logo (src/components/Navbar.tsx)
- Increase logo height from `h-8` to `h-10` for better visibility in the navigation bar

### 2. Hero Logo (src/components/Hero.tsx)
- Increase logo sizes from `h-10 sm:h-14 md:h-20` to `h-14 sm:h-20 md:h-28` so the brand is the dominant visual element on landing

### 3. Footer Logo (src/components/Footer.tsx)
- Increase logo height from `h-7` to `h-9`

### 4. Admin Sidebar Logo (src/pages/admin/AdminLayout.tsx)
- Increase logo height from `h-6` to `h-8`

### 5. Testimonials "Trusted By" Logos (src/components/Testimonials.tsx)
- Increase company name text from `text-sm md:text-base` to `text-base md:text-lg`
- Boost opacity from `text-muted-foreground/40` to `text-muted-foreground/60` (hover state from `/70` to `/90`)
- Increase the "Trusted by teams at" label opacity from `/50` to `/70`
- Add slightly more spacing between company names

### Technical Details
- All changes are CSS class adjustments only -- no structural or logic changes
- 5 files modified, each with a single-line class change

