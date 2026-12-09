# Expo Growth Web Platform

A modern, high-converting agency website built for Expo Growth. This project serves as the digital storefront for the agency, showcasing services, portfolio case studies, thought leadership (blogs), and providing multiple contact/conversion touchpoints.

## 🚀 Tech Stack

- **Framework**: [React](https://reactjs.org/) (v18+) with [Vite](https://vitejs.dev/) for lightning-fast builds and hot module replacement (HMR).
- **Language**: [TypeScript](https://www.typescriptlang.org/) for robust, type-safe development.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for rapid, utility-first styling. Custom theme configuration and CSS variables are used for consistent branding (`src/index.css` & `tailwind.config.js`).
- **Icons**: [Lucide React](https://lucide.dev/) for beautiful, consistent iconography.
- **Routing**: [React Router v6](https://reactrouter.com/) for seamless client-side navigation.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for smooth, performant micro-interactions and scroll animations.
- **Toast Notifications**: [Sonner](https://sonner.emilkowal.ski/) for elegant, toast-based user feedback (e.g., successful contact form submission, newsletter subscription).
- **Scroll Effects**: [Lenis](https://lenis.darkroom.engineering/) for buttery smooth scrolling experiences.

## 📂 Project Structure Overview

The project is structured within the `app` directory. Here is a high-level overview of the most important folders and what they contain:

```text
Expo Growth Page/
├── app/
│   ├── public/              # Static assets (images, fonts, etc.) that do not require processing
│   ├── src/                 # The core application source code
│   │   ├── components/      # Reusable React components (UI elements, Layout, Sections)
│   │   ├── data/            # Static data files (Blogs, Team, FAQs, Services)
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utility functions and library wrappers
│   │   ├── pages/           # Route-level page components
│   │   ├── types/           # Global TypeScript type definitions
│   │   ├── App.tsx          # Main application layout, routing provider, and global components (Toaster)
│   │   ├── index.css        # Global CSS rules and Tailwind directives
│   │   └── main.tsx         # The React application entry point
│   ├── package.json         # Project dependencies and scripts
│   ├── tailwind.config.js   # Tailwind CSS configuration and theme tokens
│   ├── tsconfig.json        # TypeScript configuration
│   └── vite.config.ts       # Vite bundler configuration
└── README.md                # This file
```

---

## 🔍 Detailed Folder Breakdown

### `src/components/`
This folder is the heart of the application's UI. It is further divided into domains to keep things organized:
- **`animations/`**: Contains wrapper components for animations (e.g., `AnimatedSection.tsx`, `StaggerContainer.tsx`) using Framer Motion.
- **`layout/`**: Contains global layout components like `Header.tsx` (navigation bar), `Footer.tsx`, and `BackToTop.tsx`.
- **`sections/`**: This is where page-specific sections live. Instead of having massive 1000-line page files, each page (Home, About, Services) is broken down into modular sections (e.g., `sections/about/MissionVisionSection.tsx`, `sections/home/HeroSection.tsx`).
- **`ui/`**: Contains small, highly reusable base components (like custom Buttons, Inputs, Cards).

### `src/pages/`
Contains the top-level route components. These files generally don't contain heavy UI logic; instead, they import and stack the modular sections from `src/components/sections/`.
- `HomePage.tsx`
- `AboutPage.tsx`
- `ServicesPage.tsx` (and `ServiceDetailPage.tsx`)
- `PortfolioPage.tsx` (and `CaseStudyPage.tsx`)
- `BlogPage.tsx` (and `BlogDetailPage.tsx`)
- `ContactPage.tsx`
- `PrivacyPage.tsx` & `TermsPage.tsx`

### `src/data/`
Because this website currently doesn't rely on an external CMS or database, all content is managed locally via TypeScript files. This ensures type safety and incredibly fast load times.
- `articles.ts`: Contains the array of blog posts, including content (rendered as HTML), metadata, and author info.
- `teamMembers.ts`: Defines the team members, their roles, and image assets.
- `values.ts`: Defines the company's core values.
- `faq.ts`: Contains frequently asked questions for the Home and Services pages.
- `projects.ts`: Stores portfolio case studies.

---

## 🛠️ How to Run the Project Locally

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed (v20+ recommended).
2. **Navigate to the App Directory**:
   ```bash
   cd "Expo Growth Page/app"
   ```
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   *The console will output a local URL (usually `http://localhost:5173`). Open this in your browser.*

5. **Build for Production**:
   ```bash
   npm run build
   ```
   *This compiles the TypeScript, optimizes assets, and outputs a highly optimized static bundle into the `app/dist/` directory, ready for deployment.*

---

## 🎨 Styling & Theming (Tailwind CSS)

The project utilizes a strict design system managed via Tailwind CSS. 
- **Colors**: Core brand colors (e.g., `brand`, `navy`, `surface`) are defined in `tailwind.config.js`. You can globally alter the entire website's color palette just by updating these tokens.
- **Typography**: Fonts (`font-sans`, `font-heading`) are configured in the tailwind config and applied via utility classes.
- **Global CSS**: `src/index.css` is reserved only for `@tailwind` directives, global base styles (`body`, `html`), and custom CSS variables that Tailwind hooks into. Avoid writing plain CSS unless absolutely necessary; use Tailwind utility classes instead.

## 🤝 New Developer Onboarding Checklist
1. **Adding a New Blog Post**: Open `src/data/articles.ts`, duplicate an existing object in the array, and update the fields (title, excerpt, content, image URL, author). The website will dynamically generate the new route and display it!
2. **Editing the Navigation**: Open `src/components/layout/Header.tsx` to add or remove links from the top navigation bar.
3. **Changing the Copyright Year**: Open `src/components/layout/Footer.tsx`. (Note: It is already programmed to dynamically fetch the current year via `new Date().getFullYear()`).
4. **Modifying Animations**: Check `src/components/animations/`. We use a unified `AnimatedSection` wrapper to ensure scroll-reveal animations are consistent across the entire site.


use these 

npm run build --prefix app

git add .
git commit -m "updated"
git push origin main