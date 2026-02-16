# Sky Journey

Flight tracking + stamp collection app with 3D globe visualization.

## Tech Stack

- **Fonts**: Geist (sans) + Geist Mono via `next/font/google`
- **Package Manager**: pnpm
- **3D**: Three.js + React Three Fiber

## Commands

```bash
pnpm dev          # Development server
pnpm build        # Production build
pnpm lint         # ESLint
pnpm test         # Run tests (vitest)
pnpm test:watch   # Run tests in watch mode
```

## Project Structure

```
app/                    # Next.js App Router
  layout.tsx            # Root layout (fonts, metadata, auth)
  page.tsx              # Home page
  globals.css           # Global styles, Tailwind imports, design tokens
  dashboard/page.tsx    # 3D map view
  flights/page.tsx      # Flight list
  flights/new/page.tsx  # Add flight form
  stamps/page.tsx       # Stamp collection
  stamps/[airportCode]/page.tsx  # Stamp detail
  achievements/page.tsx # Achievements & titles
  profile/page.tsx      # User profile
components/             # Reusable UI components
  ui/                   # Primitives (Button, Card, Badge, Modal, ProgressBar)
  layout/               # AppShell, BottomNavigation
  flights/              # Flight feature components
  stamps/               # Stamp feature components
  achievements/         # Achievement feature components
  map/                  # 3D globe (Three.js + React Three Fiber)
lib/                    # Utilities, hooks, constants, types
  __tests__/            # Unit tests (vitest)
  firebase.ts           # Firebase app initialization
  firestore.ts          # Firestore CRUD helpers
  auth-context.tsx      # AuthContext provider (React Context)
  use-auth.ts           # useAuth hook
  types.ts              # Shared TypeScript types
  constants.ts          # Domain constants (JAL_COLORS, airports, etc.)
  airports.ts           # Airport data and lookup
  achievements.ts       # Achievement definitions and logic
  geolocation.ts        # GPS/geolocation utilities
  test-utils.tsx        # Test render helper with providers
public/                 # Static assets (images, SVGs)
```

## Environment Setup

Copy `.env.local.example` to `.env.local` and fill in Firebase credentials.

## Conventions

- Styling: Tailwind utility classes only — no CSS Modules, no inline styles
- Images: Use `next/image` for all images
- Dark mode: Use Tailwind `dark:` prefix (system preference via `prefers-color-scheme`)

## Design Tokens

Defined in `app/globals.css` as CSS custom properties:

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--background` | `#ffffff` | `#0a0a0a` | Page/card backgrounds |
| `--foreground` | `#171717` | `#ededed` | Primary text |
| `--jal-red` | `#E60012` | `#E60012` | Primary brand, actions, active nav |
| `--jal-red-hover` | `#CC0010` | `#CC0010` | Primary hover state |
| `--jal-navy` | `#1A1A2E` | `#1A1A2E` | Secondary actions |
| `--jal-navy-light` | `#2D2D4A` | `#2D2D4A` | Secondary hover state |
| `--gray-100` | `#F5F5F5` | `#1A1A1A` | Subtle backgrounds |
| `--gray-200` | `#E5E5E5` | `#2A2A2A` | Borders, dividers |
| `--gray-400` | `#A3A3A3` | `#6B6B6B` | Secondary/disabled text |
| `--gray-600` | `#525252` | `#A3A3A3` | Tertiary text |
| `--success` | `#22C55E` | `#22C55E` | Unlocked/completed states |
| `--warning` | `#EAB308` | `#EAB308` | Alerts |

Tailwind theme mapping in `@theme inline` block:
- `--color-background` → `var(--background)`
- `--color-foreground` → `var(--foreground)`
- `--color-jal-red` → `var(--jal-red)`
- `--color-jal-red-hover` → `var(--jal-red-hover)`
- `--color-jal-navy` → `var(--jal-navy)`
- `--color-jal-navy-light` → `var(--jal-navy-light)`
- `--color-gray-100` → `var(--gray-100)`
- `--color-gray-200` → `var(--gray-200)`
- `--color-gray-400` → `var(--gray-400)`
- `--color-gray-600` → `var(--gray-600)`
- `--color-success` → `var(--success)`
- `--color-warning` → `var(--warning)`
- `--font-sans` → Geist Sans
- `--font-mono` → Geist Mono

IMPORTANT: Never hardcode colors. Add new tokens to `app/globals.css` `:root` and map them in the `@theme inline` block.

## Existing UI Components

Reuse these before creating new ones:

| Component | Path | Variants/Props |
|-----------|------|---------------|
| `Button` | `components/ui/button.tsx` | variant: `primary` (jal-red), `secondary` (jal-navy), `ghost`; size: `sm`, `md`, `lg`; rounded-full |
| `Card` | `components/ui/card.tsx` | Container with border-gray-200, rounded-2xl, shadow-sm, p-4 |
| `Badge` | `components/ui/badge.tsx` | variant: `default` (jal-red), `success`, `locked` (gray); rounded-full |
| `Modal` | `components/ui/modal.tsx` | Mobile-first dialog; rounded-t-2xl mobile, rounded-2xl desktop; title prop |
| `ProgressBar` | `components/ui/progress-bar.tsx` | current/total props; jal-red fill bar; shows percentage |

## Layout Components

| Component | Path | Purpose |
|-----------|------|---------|
| `AppShell` | `components/layout/app-shell.tsx` | Root wrapper with auth check + BottomNavigation |
| `BottomNavigation` | `components/layout/bottom-navigation.tsx` | Fixed bottom nav with 5 items (emoji icons) |

## Feature Component Directories

| Directory | Contents |
|-----------|----------|
| `components/flights/` | `flight-card.tsx`, `flight-stats.tsx` |
| `components/stamps/` | `stamp-card.tsx`, `stamp-grid.tsx`, `check-in-button.tsx` |
| `components/achievements/` | `badge-grid.tsx`, `title-card.tsx` |
| `components/map/` | `japan-globe.tsx` (Three.js), `prefecture-mesh.tsx` |

## Design Patterns

- **Text hierarchy**: `text-foreground` (primary), `text-gray-600` (secondary), `text-gray-400` (disabled)
- **Active nav**: `text-jal-red`; inactive: `text-gray-400`
- **Icons**: Emoji-based (🗾 ✈️ 📮 🏆 👤); `lucide-react` available but not primary
- **Language**: Japanese (`lang="ja"` on html)
- **Auth**: Firebase Auth via `AuthContext` provider + `useAuth` hook; `AppShell` gates authenticated routes

## Gotchas

- **`next/image` remote hosts**: Google profile images require `lh3.googleusercontent.com` in `next.config.ts` `images.remotePatterns`
- **COOP header**: `next.config.ts` sets `Cross-Origin-Opener-Policy: same-origin-allow-popups` — required for Firebase popup auth
- **Auth rewrites**: `/__/auth/*` is rewritten to `sky-journey.firebaseapp.com` in `next.config.ts` for Firebase auth flow
- **`signInWithPopup`**: Must pass `browserPopupRedirectResolver` explicitly (see parent CLAUDE.md)

---

# Figma MCP Integration Rules

## Required Flow (do not skip)

1. Run `get_design_context` first to fetch the structured representation for the exact node(s)
2. If the response is too large or truncated, run `get_metadata` to get the high-level node map, then re-fetch only the required node(s) with `get_design_context`
3. Run `get_screenshot` for a visual reference of the node variant being implemented
4. Only after you have both `get_design_context` and `get_screenshot`, download any assets needed and start implementation
5. Translate the Figma MCP output into this project's conventions (Tailwind v4, Next.js App Router, TypeScript)
6. Validate against Figma screenshot for 1:1 look and behavior before marking complete

## Implementation Rules

- Treat the Figma MCP output (React + Tailwind) as a representation of design and behavior, not as final code
- IMPORTANT: Reuse existing components (`Button`, `Card`, `Badge`, `Modal`, `ProgressBar`) from `@/components/ui/` — never duplicate
- Use the project's CSS custom properties and Tailwind theme tokens — never hardcode color/spacing values
- Respect existing routing, layout, and data-fetching patterns (App Router, Server Components by default)
- Use `next/image` for all images, `next/link` for all internal links
- Strive for 1:1 visual parity with the Figma design
- Validate the final UI against the Figma screenshot for both look and behavior

## Figma-to-Project Color Mapping

Map Figma hex colors to Tailwind theme classes (see Design Tokens section above for full token list).

## Asset Handling

- IMPORTANT: If the Figma MCP server returns a localhost source for an image or SVG, use that source directly
- IMPORTANT: DO NOT import/add new icon packages — all assets should come from the Figma payload
- IMPORTANT: DO NOT use or create placeholders if a localhost source is provided
- Store downloaded assets in `public/` (images) or as React components in `components/icons/` (SVGs)

## Styling Rules

- Use Tailwind v4 utility classes for all styling
- Colors: use Tailwind theme colors (`bg-jal-red`, `bg-background`, `text-foreground`, etc.) or add new tokens to `globals.css`
- Borders: always `border-gray-200`
- Border radius: `rounded-full` for buttons/badges, `rounded-2xl` for cards/modals
- Spacing: use Tailwind's default spacing scale (`p-3`, `p-4`, `p-6`, `gap-3`, `gap-4`)
- Typography: use `font-sans` (Geist) or `font-mono` (Geist Mono)
- Responsive: mobile-first with Tailwind breakpoint prefixes (`sm:`, `md:`, `lg:`, `xl:`)
- Dark mode: use `dark:` prefix for dark theme variants; system preference auto-detected

## Component Creation

- Place new UI primitives in `components/ui/`
- Place feature-specific components in `components/{feature}/` (e.g., `components/flights/`)
- Place layout components in `components/layout/`
- All components must accept a `className` prop for composition
- Use TypeScript interfaces for all props
- Export components as named exports (except page/layout route segments)
- Button variant pattern: `primary` (jal-red), `secondary` (jal-navy), `ghost` (transparent)
- Badge variant pattern: `default` (jal-red), `success`, `locked` (gray)
