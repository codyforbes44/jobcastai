

## Platform Refactoring Plan: Best-in-Class UX Across All Devices

### Current State Summary

The platform has a solid foundation: a public marketing site (Hero, Features, Voice Demo, FAQ, Contact), authentication (login/signup/reset), and an admin dashboard (stats, voice calls, contacts, users, org API pages). The codebase uses React + Tailwind + Framer Motion + Supabase with proper RBAC. However, there are meaningful UX, security, mobile, and architectural improvements to make.

---

### Phase 1 — Security Hardening

**Problem**: 4 RLS policies use `WITH CHECK (true)` on INSERT/UPDATE for `voice_calls`, `voice_transcripts`, and `contact_submissions`, allowing anyone to insert/update arbitrary data.

- **Fix `voice_calls` UPDATE policy**: Change from `true` to scope updates to rows the caller just created (match on session or remove anon update entirely; demo calls don't need anon update after creation)
- **Fix `voice_transcripts` INSERT policy**: Restrict to inserting only for calls that exist and are in_progress
- **Fix `contact_submissions` INSERT**: Add rate-limiting via a database function or at minimum validate required fields server-side
- **Add input validation edge function** for contact form submissions (sanitize inputs, prevent spam)

---

### Phase 2 — Public Pages UX Overhaul

**2a. Mobile Navigation**
- Add a proper full-screen mobile menu overlay with smooth transitions instead of the current collapsible div
- Increase logo touch target; ensure all nav items are 48px+ touch targets (some already are, standardize)
- Add "Back to top" in mobile menu when on long pages

**2b. Hero Section**
- Add responsive typography scaling (`clamp()` for headline sizes)
- Optimize HeroBackground: reduce particle count on mobile (performance), use `prefers-reduced-motion` to disable animations for accessibility
- Add a subtle scroll indicator (animated chevron) on mobile to signal content below

**2c. Voice Demo**
- Add a visual audio waveform/level indicator during active calls (using Web Audio API analyser)
- Improve transcript area: auto-scroll to bottom, add timestamps, improve message bubble styling
- Add connection quality indicator and graceful timeout handling
- Mobile: make transcript area taller, ensure mic button is thumb-reachable

**2d. Stats Section**
- Currently not rendered on Index page (imported but unused). Wire it back in between UseCases and FAQ
- Add `prefers-reduced-motion` support for counter animations

**2e. Testimonials Section**
- Currently not rendered on Index page. Wire it back in
- Improve swipe gesture sensitivity on mobile
- Add pause-on-hover for auto-rotation

**2f. Contact Form**
- Add client-side validation with error messages (currently relies only on HTML `required`)
- Add honeypot field for basic spam prevention
- Add loading skeleton/disabled state on the submit button with proper aria-busy

**2g. FAQ**
- Add JSON-LD FAQPage structured data for SEO/AEO (currently missing)

---

### Phase 3 — Auth Pages Polish

**3a. Login/Signup**
- Add password strength indicator on signup
- Add show/hide password toggle
- Improve form validation feedback (inline errors, not just toasts)
- Add "Remember me" checkbox
- Mobile: ensure form doesn't get hidden behind keyboard (scroll into view on focus)

**3b. Reset Password**
- Add password confirmation field (enter new password twice)
- Add password requirements text
- Handle edge case: if token is expired, show helpful message instead of infinite spinner

---

### Phase 4 — Admin Dashboard Refactoring

**4a. Responsive Layout**
- Sidebar currently uses `offcanvas` collapsible but lacks proper mobile bottom navigation alternative
- Add a mobile bottom tab bar for the 4 most-used sections (Overview, Calls, Jobs, Applications) visible on small screens
- Make all data tables use card-based layouts on mobile (< 640px) instead of horizontal-scrolling tables

**4b. Dashboard Overview**
- Add sparkline mini-charts inside stat cards for at-a-glance trends
- Org stats cards: add proper icons per metric type instead of generic Building2 for all
- Add a "Quick Actions" section (e.g., "View latest calls", "Review new contacts")
- Charts: add touch-friendly tooltips, improve axis label readability on mobile

**4c. Data Tables (Voice Calls, Contacts, Users, Jobs, Clients, Applications)**
- Extract a reusable `DataTable` component with standardized: search, filters, pagination, empty/error/loading states, responsive card view
- Replace `window.__searchTimeout` debounce pattern with a proper `useDebouncedValue` hook
- Add column sorting (click column headers to sort asc/desc)
- Add bulk selection with actions (e.g., bulk status update for contacts)
- Mobile card view: show key fields in a card layout, tap to expand details

**4d. Org API Pages (Jobs, Clients, Applications)**
- Current implementation discovers columns dynamically which works but shows raw field names; add a column config map for known fields (title, status, created_at, etc.) with proper labels, formatters, and sort
- Add status filter dropdowns (similar to VoiceCalls pattern)
- Add export to CSV button

**4e. User Management**
- Add confirmation dialog before toggling admin role (destructive action)
- Show user email (currently only shows name from profiles, but email is in auth.users which isn't directly queryable — add email to profiles table or use a server-side function)

---

### Phase 5 — Cross-Cutting Improvements

**5a. Performance**
- Add route-based code splitting with `React.lazy()` + `Suspense` for admin pages (they're large and shouldn't be in the public bundle)
- Lazy-load Framer Motion animations on public pages (reduce initial JS)
- Add image optimization: convert logo to WebP, add `loading="lazy"` to non-critical images

**5b. Accessibility**
- Add `prefers-reduced-motion` media query support globally (disable Framer Motion animations)
- Ensure all interactive elements have focus-visible rings
- Add aria-live regions for dynamic content (toast notifications, real-time updates)
- Ensure color contrast meets WCAG AA across both themes

**5c. Proper Debounce Hook**
- Create `src/hooks/useDebouncedValue.ts` to replace all `window.__timeout` patterns (used in VoiceCalls, Contacts, AdminUsers)

**5d. Error Boundaries**
- Add React Error Boundary wrapper around admin routes and public sections
- Show graceful fallback UI instead of white screen on component errors

**5e. PWA Readiness**
- Add web app manifest, service worker, and install prompt for mobile users
- Add offline indicator and cached shell

---

### Phase 6 — Edge Function Improvements

**6a. Organization Proxy**
- Fix auth: Replace `getClaims` (which may not exist on all Supabase versions) with `getUser()` for reliable token validation
- Add response caching headers (Cache-Control) for stats endpoint
- Add request timeout handling

**6b. Contact Form Backend Validation**
- Create a new edge function `validate-contact` that sanitizes input, checks rate limits, and then inserts
- Move contact form insertion from direct client insert to edge function call

---

### Implementation Priority

1. Security fixes (Phase 1) — highest priority
2. Reusable DataTable + debounce hook (Phase 4c, 5c) — reduces code duplication
3. Mobile responsive improvements (Phase 2, 4a) — immediate UX wins
4. Auth polish (Phase 3)
5. Dashboard enhancements (Phase 4b, 4d, 4e)
6. Performance + accessibility (Phase 5a, 5b, 5d)
7. PWA (Phase 5e)

### Files to Create
- `src/hooks/useDebouncedValue.ts`
- `src/components/admin/DataTable.tsx` (reusable)
- `src/components/admin/MobileBottomNav.tsx`
- `src/components/admin/StatCard.tsx`
- `src/components/ErrorBoundary.tsx`
- `supabase/functions/validate-contact/index.ts`

### Files to Modify
- `src/pages/Index.tsx` (re-add Stats + Testimonials)
- `src/pages/Auth.tsx` (validation, password toggle, strength)
- `src/pages/ResetPassword.tsx` (confirm password, expiry handling)
- `src/pages/admin/AdminLayout.tsx` (mobile bottom nav)
- `src/pages/admin/Dashboard.tsx` (sparklines, quick actions)
- `src/pages/admin/VoiceCalls.tsx` (use DataTable)
- `src/pages/admin/Contacts.tsx` (use DataTable)
- `src/pages/admin/AdminUsers.tsx` (confirmation dialog, use DataTable)
- `src/pages/admin/OrgJobs.tsx` (column config, filters)
- `src/pages/admin/OrgClients.tsx` (column config, filters)
- `src/pages/admin/OrgApplications.tsx` (column config, filters)
- `src/components/Navbar.tsx` (mobile menu overhaul)
- `src/components/VoiceDemo.tsx` (waveform, auto-scroll)
- `src/components/ContactForm.tsx` (validation, honeypot)
- `src/components/FAQ.tsx` (JSON-LD)
- `src/components/HeroBackground.tsx` (reduced-motion, mobile perf)
- `src/App.tsx` (lazy loading, error boundaries)
- Database migration: tighten RLS policies

### Database Changes
- Tighten 4 overly permissive RLS policies
- Add email column to profiles (or create server-side function to fetch user emails for admin view)

