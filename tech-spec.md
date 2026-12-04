# ExpoGrowth — Technical Specification

## Project Overview

**Project Name:** ExpoGrowth Private Limited — Corporate Website
**Type:** Multi-page corporate IT services/agency website (React SPA with client-side routing)
**Pages:** Home, About, Services, Portfolio, Blog (listing), Blog Detail, Contact, Privacy Policy, Terms & Conditions (9 pages)
**Design System:** Premium SaaS/agency aesthetic, light backgrounds with deep navy accents, glassmorphism cards, rounded pill buttons, smooth scroll-triggered animations

---

## Development Environment

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.x | UI framework |
| TypeScript | 5.7+ | Type safety |
| Vite | 6.x | Build tool & dev server |
| Tailwind CSS | 3.4.x | Utility-first styling |
| PostCSS | 8.x | CSS processing |
| shadcn/ui | latest | Accessible UI primitives |

### Key Configuration

**Tailwind CSS v3** (not v4) — standard setup with `tailwind.config.js`, `postcss.config.js`, and `@tailwindcss/vite` plugin. Custom theme extends the default with ExpoGrowth design tokens.

**Vite 6.x** — standard React+TypeScript template. Configure `@` alias to `src/` directory. Client-side routing via `react-router-dom` with `HashRouter` (static deployment compatible).

**Fonts** — loaded via Google Fonts CDN link in `index.html` for Manrope, Inter, and Poppins. `tailwind.config.js` extends `fontFamily` with these three families.

**Lenis CSS** — import `lenis/dist/lenis.css` in the main entry point for proper smooth-scroll styling.

---

## Dependencies

### Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.0.0 | Core React library |
| `react-dom` | ^19.0.0 | React DOM renderer |
| `react-router-dom` | ^7.1.0 | Client-side routing (HashRouter) |
| `motion` | ^12.0.0 | React animation library (formerly framer-motion). Provides `motion`, `AnimatePresence`, `useInView`, `useReducedMotion` |
| `lenis` | ^1.2.0 | Smooth scroll library. Provides `ReactLenis` component from `lenis/react` |
| `react-countup` | ^6.5.0 | Animated number counters with scroll-trigger (`enableScrollSpy`, `scrollSpyOnce`) |
| `lucide-react` | ^0.460.0 | Icon library (all icons referenced in design — Globe, ShoppingBag, Code2, FileText, etc.) |
| `@fontsource/manrope` | ^5.0.0 | Self-hosted Manrope font (weights 500, 600, 700, 800) |
| `@fontsource/inter` | ^5.0.0 | Self-hosted Inter font (weights 300, 400, 500, 600) |
| `@fontsource/poppins` | ^5.0.0 | Self-hosted Poppins font (weights 400, 500, 600) |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `typescript` | ^5.7.0 | TypeScript compiler |
| `vite` | ^6.0.0 | Build tool |
| `@vitejs/plugin-react` | ^4.3.0 | Vite React plugin |
| `tailwindcss` | ^3.4.0 | CSS utility framework |
| `postcss` | ^8.4.0 | CSS processing |
| `autoprefixer` | ^10.4.0 | Vendor prefix automation |
| `@types/react` | ^19.0.0 | React type definitions |
| `@types/react-dom` | ^19.0.0 | React DOM type definitions |

### shadcn/ui Components (installed via CLI)

| Component | Registry Source | Usage |
|-----------|----------------|-------|
| `accordion` | `@shadcn/accordion` | FAQ sections (home, contact, service detail pages) |
| `select` | `@shadcn/select` | Service dropdown, budget select in contact forms |
| `input` | `@shadcn/input` | Contact forms, newsletter signup |
| `textarea` | `@shadcn/textarea` | Message field in contact forms |
| `badge` | `@shadcn/badge` | Category badges on blog cards, portfolio cards |
| `separator` | `@shadcn/separator` | Section dividers, footer separators |

All shadcn components are installed with `npx shadcn add <component>` and stored in `src/components/ui/`. Custom styling overrides applied to match ExpoGrowth design tokens (colors, border-radius, shadows).

---

## Component Inventory

### Layout Components (shared across all pages)

| Component | Source | Notes |
|-----------|--------|-------|
| `Header` | Custom | Fixed position, transparent-to-solid scroll transition (scroll > 100px). Contains logo, nav links (Home, About, Services, Portfolio, Blog, Contact), dropdown for Services, hamburger on mobile. Mobile panel slides from right (320px). |
| `Footer` | Custom | 4-column grid (company info, quick links, services, newsletter). Dark background `#071B34`. Responsive: 4→2→1 column. |
| `PageHero` | Custom | Reusable page hero with gradient background, label, heading, subtext, breadcrumb. Used on About, Services, Portfolio, Blog, Contact, Privacy, Terms pages. |
| `StickyCTABar` | Custom | Fixed bottom bar, appears after scrolling past hero. Dismissible with localStorage persistence (7-day reappear). Contains "Get Free Consultation" and "View Our Work" CTAs. |

### shadcn/ui Components (installed)

| Component | Customization |
|-----------|---------------|
| `Accordion` | Restyled: border `#E2E8F0`, border-radius 12px, padding 24px. Custom plus/minus toggle icon in `#0A4DA2`. |
| `Select` | Restyled: pill-shaped border-radius (9999px), dark variant for contact form on dark background. |
| `Input` | Restyled: pill-shaped border-radius (9999px), dark variant for contact form. |
| `Textarea` | Restyled: 16px border-radius, dark variant for contact form. |
| `Badge` | Restyled: pill shape, `#F5F9FF` background, `#0A4DA2` text. |

### Custom Animation Components

| Component | Description |
|-----------|-------------|
| `AnimatedSection` | Wrapper using `motion` + `useInView` for fade+translateY(30px→0) entrance. Props: `delay`, `staggerChildren`, `direction` (up/left/right). Used on nearly every section. |
| `StaggerContainer` | `motion` container that staggers children with configurable delay. Children use `itemVariants` for entrance. |
| `HeroEntrance` | Orchestrated page-load animation sequence: overlay wipe → nav fade → headline character split → subheadline → CTAs → hero image. Uses `motion` timeline with delays. |
| `OverlayWipe` | Three vertical colored strips that slide in then out to reveal content. Used on home hero. |
| `CharacterReveal` | Splits text into individual characters, each animates with stagger. Used for hero headline. |
| `AnimatedCounter` | Wrapper around `react-countup` with `enableScrollSpy` and `scrollSpyOnce`. Used on stats sections. |
| `BrandCarousel` | CSS marquee animation (30s linear infinite) of brand logos. Grayscale default, full color on hover. |
| `TimelineConnector` | Animated SVG line that draws on scroll (scaleX/scaleY 0→1). Used on About timeline and Process section. |
| `TestimonialCarousel` | Carousel with 3 visible cards (desktop), navigation arrows, dot indicators, auto-play 5s. Uses `AnimatePresence` for slide transitions. |
| `FilterGrid` | Generic filterable grid with pill tabs and animated card transitions using `AnimatePresence`. Used on Portfolio and Blog pages. |

### Page Section Components (Home)

| Section | Key Components |
|---------|---------------|
| Hero | `HeroEntrance`, `OverlayWipe`, `CharacterReveal`, floating mockup with glassmorphism cards |
| Stats | `AnimatedCounter` x4, `BrandCarousel` |
| Services | 8 `ServiceCard` components in 3-column grid |
| Why Choose Us | 8 feature items with check icons, workspace illustration |
| Industries | 10 `IndustryCard` components in 5-column grid |
| Working Models | 3 pricing-style cards on dark gradient background |
| Process | 6 numbered steps with `TimelineConnector` |
| Portfolio Preview | `FilterGrid` with 4 project cards |
| Testimonials | `TestimonialCarousel` with 4 testimonial cards |
| Blog Preview | 3 `BlogCard` components |
| Contact CTA | Contact form + info on dark gradient |
| FAQ | shadcn `Accordion` with 6 items |

### Page Section Components (About)

| Section | Key Components |
|---------|---------------|
| Our Story | Two-column: narrative + 8-item vertical timeline with `TimelineConnector` |
| Mission & Vision | Two side-by-side cards with gradient icon circles |
| Team | 4 `TeamMemberCard` in 4-column grid |
| Company Values | 6 `ValueCard` in 3-column grid |
| Achievements | 8 `AchievementCard` with `AnimatedCounter` |
| Tech Expertise | 3 category cards with tech icon grids |
| CTA | Standard dark gradient CTA |

### Page Section Components (Services)

| Section | Key Components |
|---------|---------------|
| Quick Grid | 8 mini service pills, clickable for smooth scroll to sections |
| Detail Sections (x7) | Alternating two-column layouts (text + illustration) for each service |
| CTA | Standard dark gradient CTA |

### Page Section Components (Portfolio)

| Section | Key Components |
|---------|---------------|
| Filter Grid | `FilterGrid` with category tabs, 8 `PortfolioCard` with hover overlay |
| CTA | Standard dark gradient CTA |

### Page Section Components (Blog)

| Section | Key Components |
|---------|---------------|
| Search & Categories | Search input + category pill filters |
| Featured Article | Two-column featured card (image + content) |
| Blog Grid | 9 `BlogCard` in 3-column grid |
| Pagination | Page number circles with prev/next |

### Page Section Components (Blog Detail)

| Section | Key Components |
|---------|---------------|
| Article Header | Category, title, author, date, read time |
| Article Image | Full-width featured image |
| Article Content | Rich text with custom typography (H2, H3, lists, code blocks, blockquotes) |
| Article Footer | Tags, share buttons, author bio card |
| Related Articles | 3 `BlogCard` in grid |

### Page Section Components (Contact)

| Section | Key Components |
|---------|---------------|
| Contact Form | Name, email, phone, service select, budget select, message textarea, submit button |
| Contact Info | Email, phone, address, business hours, social links |
| Map | Google Maps embed (iframe) with overlay card |
| FAQ | shadcn `Accordion` with 6 contact-specific items |
| CTA | "Prefer to Call?" with tel: link |

### Page Section Components (Privacy Policy / Terms)

| Section | Key Components |
|---------|---------------|
| Policy Content | Rich text renderer with H2/H3 headings, paragraphs, lists. Custom styling per design tokens. |

---

## Animation Implementation Plan

### Library Selection Rationale

| Animation Need | Library | Rationale |
|---------------|---------|-----------|
| Scroll-triggered entrances (fade + translateY) | `motion` (`useInView` + `motion.div`) | Declarative, viewport-based, respects `prefers-reduced-motion` |
| Hero entrance sequence | `motion` (variants + stagger) | Orchestrated multi-step animation with precise timing |
| Character-by-character text reveal | `motion` (split text + staggerChildren) | Native React integration, no DOM manipulation |
| Animated counters | `react-countup` | Purpose-built, `enableScrollSpy` for auto-trigger, minimal config |
| Testimonial carousel | `motion` (`AnimatePresence` + drag) | Exit/enter animations, drag gesture support |
| Brand logo marquee | CSS animation | No JS needed, GPU-composited, performant |
| Floating mockup | CSS animation (`@keyframes`) | Simple infinite loop, no JS overhead |
| Overlay wipe | `motion` (clipPath/translateX) | Precise timing control with variants |
| Page transitions | `motion` (`AnimatePresence`) | Wrap `Routes` in `AnimatePresence`, fade in/out |
| Button/card hovers | CSS transitions | Simple translateY + shadow, no JS needed |
| Accordion expand/collapse | shadcn Accordion built-in | Handles height animation natively |
| Filter transitions | `AnimatePresence` (layout animations) | Cards fade out/in on filter change |
| Timeline line draw | `motion` (scaleX/Y) + `useInView` | Scale from 0→1 on scroll trigger |
| Navbar scroll transition | `useState` + scroll listener + CSS | State-driven class toggle |
| Smooth scrolling | `lenis` (`ReactLenis`) | Butter-smooth interpolation, integrates with React |

### Key Animation Implementations

**Global Entrance Pattern:**

```tsx
// AnimatedSection.tsx — reusable scroll-triggered entrance
const variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] }
  })
};
// Usage: wrap each section content, index passed as custom prop
```

**Stagger Container Pattern:**

```tsx
// StaggerContainer.tsx
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } }
};
```

**Counter Implementation:**

```tsx
// AnimatedCounter.tsx — wraps react-countup
<CountUp end={7} suffix="+" duration={2} enableScrollSpy scrollSpyOnce />
```

**Smooth Scroll Setup:**

```tsx
// App.tsx — Lenis wrapper
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

<ReactLenis root options={{ lerp: 0.1 }}>
  <AppContent />
</ReactLenis>
```

**Page Transitions:**

```tsx
// Wrap Routes in AnimatePresence with mode="wait"
<AnimatePresence mode="wait">
  <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
    <Routes>...</Routes>
  </motion.div>
</AnimatePresence>
```

### Easing Definitions (Tailwind + Motion)

| Name | Value | Usage |
|------|-------|-------|
| ease-smooth | `[0.4, 0, 0.2, 1]` | Default transitions |
| ease-out-expo | `[0.16, 1, 0.3, 1]` | Dramatic entrances |
| ease-in-out-cubic | `[0.65, 0, 0.35, 1]` | Overlay wipes |
| ease-bounce | `[0.34, 1.56, 0.64, 1]` | Playful elements (icon pop) |

Defined in `tailwind.config.js` for CSS transitions and in a shared constants file for `motion`.

### Reduced Motion Support

All animation components check `useReducedMotion()` from `motion/react`. When `true`:
- All entrance animations render at final state immediately (duration = 0)
- Hero entrance plays as instant reveal (no stagger)
- Counter displays final number without animation
- Floating/parallax effects disabled
- Carousel transitions use instant swap

---

## State & Logic Plan

### Form State Management (Contact Form)

- **React `useState`** for form field values, validation errors, submission status
- Validation: name (required), email (regex), phone (optional, format check), service (required), message (required, min 10 chars)
- Submission state: `idle` → `submitting` → `success` | `error`
- Success state: form replaced with checkmark + confirmation message
- Error state: inline field-level error messages (13px, `#EF4444`)

### Newsletter State (Footer)

- React `useState` for email input and submission status
- Simple email validation, success state with confirmation

### Header Scroll State

- `useState` for `isScrolled` boolean (threshold: 100px)
- `useEffect` with scroll event listener + cleanup
- `useState` for mobile menu `isOpen` boolean
- `useState` for dropdown `activeDropdown` string | null

### Sticky CTA Bar State

- `useState` for `isVisible` boolean
- `useEffect` checks scroll position (past hero) AND `localStorage` for dismiss timestamp (reappears after 7 days)
- Dismiss action: set localStorage timestamp + hide bar

### Portfolio/Blog Filter State

- `useState` for `activeFilter` string (default: "All")
- Filter function applied to data array before rendering
- `AnimatePresence` handles exit/enter of filtered cards

### Portfolio Card Hover State

- CSS-only hover using Tailwind group-hover (`group` on card, `group-hover:opacity-100` on overlay)
- No JS state needed

### Testimonial Carousel State

- `useState` for `currentIndex` (0-based)
- `useEffect` for auto-play interval (5s), cleared on hover
- Touch/swipe: `onDragEnd` from `motion` with velocity detection
- Navigation: prev/next buttons update index with bounds checking
- Dots: derived from total items / items per viewport

### Blog Pagination State

- `useState` for `currentPage` (1-based)
- 9 articles / 9 per page = 1 page for now, but logic supports multiple
- `useMemo` for paginated slice of articles array

---

## Data Structures

### Service Data

```typescript
interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon; // from lucide-react
  slug: string;
}
// 8 items — used on Home (services grid), Services page (quick grid + detail sections), Footer (services links)
```

### Portfolio Project Data

```typescript
interface Project {
  id: string;
  title: string;
  category: 'Shopify' | 'Frontend' | 'Landing Pages' | 'Custom Development';
  industry: string;
  tech: string;
  description: string;
  image: string; // asset path
}
// 8 items — used on Home (portfolio preview), Portfolio page (full gallery)
```

### Blog Article Data

```typescript
interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string; // asset path
  readTime: string;
  content?: string; // full HTML/markdown content for detail page
  author: { name: string; title: string; avatar: string };
  tags: string[];
}
// 9 items — used on Blog listing + Blog detail (route param :slug)
```

### Testimonial Data

```typescript
interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  initials: string;
  rating: number;
}
// 4 items — used on Home (testimonials carousel)
```

### FAQ Data

```typescript
interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
// 6 items (home), 6 items (contact) — separate arrays per page
```

### Industry Data

```typescript
interface Industry {
  id: string;
  name: string;
  icon: LucideIcon;
}
// 10 items — used on Home (industries grid)
```

### Process Step Data

```typescript
interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}
// 6 items — used on Home (process section)
```

### Team Member Data

```typescript
interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  initials: string;
}
// 4 items — used on About page (team section)
```

### Value Data

```typescript
interface CompanyValue {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}
// 6 items — used on About page (values section)
```

### Achievement Data

```typescript
interface Achievement {
  id: string;
  number: string; // display value
  numericEnd: number;
  suffix: string;
  label: string;
}
// 8 items — used on About page (achievements section)
```

### Timeline Data

```typescript
interface TimelineItem {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
}
// 8 items — used on About page (our story section)
```

### Working Model Data

```typescript
interface WorkingModel {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  cta: string;
  badge?: string;
}
// 3 items — used on Home (working models section)
```

---

## Project File Structure

```
├── public/
│   ├── images/
│   │   ├── hero-mockup.jpg          # Generated hero website mockup
│   │   ├── workspace-illustration.jpg # Generated workspace illustration
│   │   ├── frontend-illustration.jpg  # Generated code editor illustration
│   │   ├── shopify-illustration.jpg   # Generated Shopify store mockup
│   │   ├── redesign-illustration.jpg  # Generated before/after comparison
│   │   ├── landing-illustration.jpg   # Generated landing page mockup
│   │   ├── performance-illustration.jpg # Generated performance dashboard
│   │   ├── custom-illustration.jpg    # Generated architecture diagram
│   │   ├── maintenance-illustration.jpg # Generated support dashboard
│   │   ├── blog-1.jpg – blog-9.jpg   # 9 generated blog featured images
│   │   ├── portfolio-1.jpg – portfolio-8.jpg # 8 generated portfolio screenshots
│   │   ├── article-1.jpg            # Blog detail featured image
│   │   ├── author-avatar.jpg        # Blog author avatar
│   │   └── team-1.jpg – team-4.jpg  # 4 generated team member photos
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ui/                     # shadcn/ui components (auto-installed)
│   │   │   ├── accordion.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── separator.tsx
│   │   │   └── textarea.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx          # Fixed header with scroll transition, mobile menu
│   │   │   ├── Footer.tsx          # 4-column footer with newsletter
│   │   │   ├── StickyCTABar.tsx    # Dismissible bottom CTA bar
│   │   │   └── PageHero.tsx        # Reusable page hero (label + heading + subtext + breadcrumb)
│   │   ├── animations/
│   │   │   ├── AnimatedSection.tsx  # Scroll-triggered entrance wrapper
│   │   │   ├── StaggerContainer.tsx # Stagger children animations
│   │   │   ├── HeroEntrance.tsx     # Orchestrated hero load sequence
│   │   │   ├── OverlayWipe.tsx      # Colored strip wipe animation
│   │   │   ├── CharacterReveal.tsx  # Per-character text animation
│   │   │   ├── AnimatedCounter.tsx  # react-countup wrapper
│   │   │   ├── BrandCarousel.tsx    # CSS marquee logo carousel
│   │   │   ├── TimelineConnector.tsx # Animated SVG line
│   │   │   ├── TestimonialCarousel.tsx # Carousel with auto-play
│   │   │   └── FilterGrid.tsx       # Generic filterable animated grid
│   │   ├── cards/
│   │   │   ├── ServiceCard.tsx      # Service icon + title + description
│   │   │   ├── IndustryCard.tsx     # Industry icon + name
│   │   │   ├── BlogCard.tsx         # Image + category + title + excerpt
│   │   │   ├── PortfolioCard.tsx    # Image + overlay + category + details
│   │   │   ├── TestimonialCard.tsx  # Quote + author + rating
│   │   │   ├── TeamMemberCard.tsx   # Photo + name + title + bio
│   │   │   ├── ValueCard.tsx        # Icon + title + description
│   │   │   ├── AchievementCard.tsx  # Number counter + label
│   │   │   ├── WorkingModelCard.tsx # Dark pricing-style card
│   │   │   ├── ProcessStepCard.tsx  # Numbered step card
│   │   │   ├── StatCard.tsx         # Stats counter card
│   │   │   └── GlassCard.tsx        # Glassmorphism card variant
│   │   ├── shared/
│   │   │   ├── SectionLabel.tsx     # "SECTION NAME" overline label
│   │   │   ├── SectionHeading.tsx   # Section H2 heading
│   │   │   ├── SectionSubtext.tsx   # Section description paragraph
│   │   │   ├── CTAButtons.tsx       # Primary + Secondary button pair
│   │   │   ├── DarkCTASection.tsx   # Reusable dark gradient CTA block
│   │   │   └── Breadcrumb.tsx       # Home / Page nav
│   │   └── sections/
│   │       ├── home/                  # Home page sections
│   │       │   ├── HeroSection.tsx
│   │       │   ├── StatsSection.tsx
│   │       │   ├── ServicesSection.tsx
│   │       │   ├── WhyChooseSection.tsx
│   │       │   ├── IndustriesSection.tsx
│   │       │   ├── WorkingModelsSection.tsx
│   │       │   ├── ProcessSection.tsx
│   │       │   ├── PortfolioPreviewSection.tsx
│   │       │   ├── TestimonialsSection.tsx
│   │       │   ├── BlogPreviewSection.tsx
│   │       │   ├── ContactCTASection.tsx
│   │       │   └── FAQSection.tsx
│   │       ├── about/                 # About page sections
│   │       │   ├── StorySection.tsx
│   │       │   ├── MissionVisionSection.tsx
│   │       │   ├── TeamSection.tsx
│   │       │   ├── ValuesSection.tsx
│   │       │   ├── AchievementsSection.tsx
│   │       │   ├── TechExpertiseSection.tsx
│   │       │   └── AboutCTASection.tsx
│   │       ├── services/              # Services page sections
│   │       │   ├── QuickGridSection.tsx
│   │       │   ├── FrontendDetail.tsx
│   │       │   ├── ShopifyDetail.tsx
│   │       │   ├── RedesignDetail.tsx
│   │       │   ├── LandingPageDetail.tsx
│   │       │   ├── OptimizationDetail.tsx
│   │       │   ├── CustomDevDetail.tsx
│   │       │   ├── MaintenanceDetail.tsx
│   │       │   └── ServicesCTASection.tsx
│   │       ├── portfolio/             # Portfolio page sections
│   │       │   ├── PortfolioGallery.tsx
│   │       │   └── PortfolioCTA.tsx
│   │       ├── blog/                  # Blog page sections
│   │       │   ├── BlogSearchCategories.tsx
│   │       │   ├── FeaturedArticle.tsx
│   │       │   ├── BlogGrid.tsx
│   │       │   └── BlogPagination.tsx
│   │       ├── blog-detail/           # Blog detail page sections
│   │       │   ├── ArticleHeader.tsx
│   │       │   ├── ArticleContent.tsx
│   │       │   ├── ArticleFooter.tsx
│   │       │   └── RelatedArticles.tsx
│   │       ├── contact/               # Contact page sections
│   │       │   ├── ContactForm.tsx
│   │       │   ├── ContactInfo.tsx
│   │       │   ├── MapSection.tsx
│   │       │   ├── ContactFAQ.tsx
│   │       │   └── ContactCTA.tsx
│   │       └── legal/                 # Legal pages shared section
│   │           └── LegalContent.tsx
│   ├── data/
│   │   ├── services.ts              # 8 service items
│   │   ├── projects.ts              # 8 portfolio projects
│   │   ├── articles.ts              # 9 blog articles (with full content for detail)
│   │   ├── testimonials.ts          # 4 testimonials
│   │   ├── faq.ts                   # 6 home FAQs + 6 contact FAQs
│   │   ├── industries.ts            # 10 industries
│   │   ├── processSteps.ts          # 6 process steps
│   │   ├── teamMembers.ts           # 4 team members
│   │   ├── values.ts                # 6 company values
│   │   ├── achievements.ts          # 8 achievements
│   │   ├── timeline.ts              # 8 timeline items
│   │   ├── workingModels.ts         # 3 working models
│   │   └── navLinks.ts              # Navigation link config
│   ├── hooks/
│   │   ├── useScrollPosition.ts     # Scroll position for header/CTA
│   │   ├── useLocalStorage.ts       # Dismiss CTA bar persistence
│   │   └── useLenisScrollTo.ts      # Programmatic scroll-to with Lenis
│   ├── lib/
│   │   ├── utils.ts                 # cn() utility (shadcn)
│   │   └── constants.ts             # Easing values, colors, animation defaults
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── PortfolioPage.tsx
│   │   ├── BlogPage.tsx
│   │   ├── BlogDetailPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── PrivacyPage.tsx
│   │   └── TermsPage.tsx
│   ├── types/
│   │   └── index.ts                 # Shared TypeScript interfaces
│   ├── App.tsx                      # Root: Lenis + AnimatePresence + Routes + Header + Footer + StickyCTA
│   ├── main.tsx                     # Entry: ReactDOM.createRoot, font imports, Lenis CSS
│   ├── index.css                    # Global styles, Tailwind directives, custom scrollbar
│   └── index.html                   # HTML entry, Google Fonts link tags
├── components.json                  # shadcn/ui configuration
├── tailwind.config.js               # Custom theme: colors, fonts, shadows, border-radius, screens
├── postcss.config.js                # PostCSS with Tailwind + Autoprefixer
├── tsconfig.json                    # TypeScript config with path aliases
├── vite.config.ts                   # Vite config with @ alias
├── package.json
└── README.md
```

---

## Tailwind Configuration

### Custom Theme Extensions

**Colors:** All ExpoGrowth design tokens mapped:
- `primary: { DEFAULT: '#0A4DA2', dark: '#083D82' }`
- `sky: { brand: '#1DA1F2' }`
- `navy: { DEFAULT: '#071B34', light: '#0E2A4A' }`
- `surface: { DEFAULT: '#F5F9FF', offwhite: '#F8FAFC' }`
- All neutral shades from design mapped to `text-primary`, `text-secondary`, `text-muted`, `border`, `border-light`

**Fonts:** `font-heading: ['Manrope', ...]`, `font-body: ['Inter', ...]`, `font-ui: ['Poppins', ...]`

**Shadows:** All 6 shadow tokens mapped

**Border Radius:** All radius tokens mapped (sm: 6px, md: 8px, lg: 12px, xl: 16px, 2xl: 20px, full: 9999px)

**Screens:** Standard breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) — max-width container is 1280px (xl)

---

## Routing

| Route | Page Component |
|-------|---------------|
| `/` | `HomePage` |
| `/about` | `AboutPage` |
| `/services` | `ServicesPage` |
| `/portfolio` | `PortfolioPage` |
| `/blog` | `BlogPage` |
| `/blog/:slug` | `BlogDetailPage` |
| `/contact` | `ContactPage` |
| `/privacy` | `PrivacyPage` |
| `/terms` | `TermsPage` |

`HashRouter` is used for static deployment compatibility. Page transitions use `AnimatePresence` with `mode="wait"` around routes.

---

## Responsive Strategy

**Breakpoints:** Mobile-first with standard Tailwind breakpoints.

| Breakpoint | Container Padding | Grid Columns |
|------------|------------------|--------------|
| Mobile (<768px) | 24px horizontal | 1 column |
| Tablet (768-1024px) | 48px horizontal | 2 columns |
| Desktop (>1024px) | 64px horizontal | 3-5 columns |

**Key responsive adaptations:**
- Header: full nav → condensed → hamburger
- Hero: two-column → stacked, text centered
- Services grid: 3 → 2 → 1
- Industries grid: 5 → 3 → 2
- Working models: 3 → 1
- Process: horizontal with line → vertical with line → stacked
- Portfolio/Blog grid: 2/3 → 1
- Footer: 4 → 2 → 1 columns
- Testimonials carousel: 3 → 2 → 1 visible cards
- Contact form: two-column → stacked
- About timeline: side-by-side → full-width stacked
- Font sizes: all heading tokens have mobile variants (e.g., Display 60px → 36px)

---

## Performance Considerations

1. **Image optimization:** All images served from `/public/images/` with appropriate sizing. Use `loading="lazy"` for below-fold images.
2. **Animation performance:** All animations use `transform` and `opacity` only (GPU-composited). No layout-triggering properties animated.
3. **Bundle size:** Lenis is lightweight (~3KB). `motion` tree-shakes unused features. Lucide icons are tree-shakeable.
4. **Code splitting:** Route-level code splitting with `React.lazy()` and `Suspense` for each page.
5. **Font loading:** `@fontsource` packages provide self-hosted fonts with `font-display: swap` for no FOIT.
6. **CSS:** Tailwind's JIT mode generates only used utility classes. Purge unused styles in production.
7. **Smooth scroll:** Lenis uses `requestAnimationFrame` and integrates with browser's native scroll, minimal overhead.
