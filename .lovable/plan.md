

# Rebrand JobCastAI with New Logo and Color Palette

## Overview
Replace the current logo with the uploaded JobCastAI logo image and restyle the entire application using the new brand colors:
- **#E30613** (Red) -- primary brand color
- **#2C2C2C** (Dark Charcoal) -- text and dark surfaces
- **#8A8A8A** (Gray) -- muted/secondary text

The current dark-themed blue/purple design will shift to a **clean, professional light theme** that matches the logo's white-background aesthetic.

---

## 1. Replace the Logo

- Copy `user-uploads://IMG_4788.png` to `src/assets/JobCastAI_Logo.png` (overwrite existing)
- The logo is already imported in Navbar, Hero, and Footer -- no import changes needed

## 2. Restyle the Theme (src/index.css)

Update all CSS custom properties to a light theme built around the brand colors:

| Token | Current (dark blue/purple) | New Value |
|-------|---------------------------|-----------|
| `--background` | Dark navy | White (`0 0% 100%`) |
| `--foreground` | Light gray | Charcoal (`0 0% 17%` = #2C2C2C) |
| `--primary` | Electric blue | Red (`0 89% 45%` = #E30613) |
| `--secondary` | Purple | Charcoal (`0 0% 17%`) |
| `--muted` | Dark navy | Light gray (`0 0% 96%`) |
| `--muted-foreground` | Dim gray | Gray (`0 0% 54%` = #8A8A8A) |
| `--accent` | Purple | Red (same as primary) |
| `--card` | Dark card | White/near-white |
| `--border` | Dark border | Light gray border |
| `--ring` | Blue | Red |

Remove `class="dark"` from `index.html`.

## 3. Update Utility Classes (src/index.css)

- `.gradient-text` -- red-to-charcoal gradient instead of blue-to-purple
- `.glow-blue` / `.glow-purple` -- replace with `.glow-red` using #E30613
- `.glass-card` -- adjust for light theme (lighter backdrop, subtle border)

## 4. Update Component Styles

Components reference `gradient-text`, `glass-card`, and theme tokens. Most will adapt automatically via CSS variables, but a few need direct updates:

- **Hero.tsx**: Background gradient orbs change from blue/purple to red/charcoal tints. Voice wave gradient updates. CTA button gradient uses red shades.
- **Navbar.tsx**: Background blur adapts via CSS variables. "Book a Call" button uses primary (red).
- **HowItWorks.tsx, Features.tsx, UseCases.tsx**: Icon accent colors and card hover states shift to red/charcoal via primary token.
- **VoiceDemo.tsx**: Mic button gradient changes from blue/purple to red. Connected state pulse uses red.
- **Testimonials.tsx**: Accent label and avatar gradient update to red/charcoal.
- **Stats.tsx**: Background shape color updates.
- **ContactForm.tsx**: Submit button and focus ring styles use red.
- **Footer.tsx**: Border and link hover colors adapt via tokens.

## 5. Tailwind Config (tailwind.config.ts)

No structural changes needed -- colors are driven by CSS variables. The `keyframes` and `animation` entries remain the same.

---

## Technical Details

### Files Modified
1. `src/assets/JobCastAI_Logo.png` -- replaced with uploaded logo
2. `index.html` -- remove `class="dark"` from `<html>`
3. `src/index.css` -- full CSS variable overhaul + utility class updates
4. `src/components/Hero.tsx` -- gradient orb colors, CTA gradient, wave colors
5. `src/components/VoiceDemo.tsx` -- mic button gradient
6. `src/components/Testimonials.tsx` -- accent color references
7. `src/components/Features.tsx` -- any hardcoded color references
8. `src/components/Stats.tsx` -- background shape color
9. `src/components/ContactForm.tsx` -- button gradient if hardcoded

### Approach
The majority of the restyle happens in `src/index.css` by changing CSS custom properties. Components using Tailwind's `bg-primary`, `text-primary`, `text-muted-foreground`, etc. will automatically pick up the new colors. Only components with hardcoded gradient classes (e.g., `from-primary to-accent`) or inline color values need individual edits.

