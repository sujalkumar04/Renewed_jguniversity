# JG University - Landing Page

A highly premium, tech-driven, and fully responsive landing page for **JG University**. This application showcases the university's programs, leaders, campus, and highlights using modern web design principles. It features smooth scroll animations, a dark-themed premium aesthetic, and highly optimized component architecture.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Library:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)

## ✨ Key Features

- **Premium Design System:** Uses a cohesive "Deep Navy and Gold" aesthetic with responsive layouts and fluid typography.
- **Dynamic Animations:** Scroll-triggered reveal animations powered by Framer Motion.
- **Hero Section:** Stunning cinematic photography combined with animated particle effects and abstract blobs.
- **Programs & Strengths:** Interactive grids showcasing academic disciplines and core competencies.
- **Our Leaders:** Professional photo cards highlighting the university leadership.
- **Testimonials:** Custom auto-playing carousel featuring student feedback.
- **Partners:** Infinite horizontal scrolling marquee showcasing industry collaborations (pure CSS, pause-on-hover).
- **Campus Gallery:** Masonry-style photo gallery with hover-zoom effects.
- **Performance Optimized:** Uses `next/image` for automatic image optimization and lazy loading.

## 📁 Project Structure

```text
jg-university/
├── app/
│   ├── layout.js       # Root layout and metadata
│   ├── page.js         # Main landing page assembling all sections
│   └── globals.css     # Global CSS and custom animations
├── components/
│   ├── Navbar.jsx      # Sticky navigation with smooth scroll
│   └── Footer.jsx      # Multi-column footer with social links
├── sections/
│   ├── Hero.jsx        # Top banner with CTA
│   ├── About.jsx       # Welcome and highlights
│   ├── Programs.jsx    # Academic programs grid
│   ├── Strengths.jsx   # Core competencies
│   ├── Leaders.jsx     # University leadership profiles
│   ├── Testimonials.jsx# Student review carousel
│   ├── Partners.jsx    # Infinite scrolling logos
│   ├── Campus.jsx      # Photo gallery and facilities
│   └── CTA.jsx         # Bottom call-to-action
└── public/
    └── images/         # Static assets (campus, leaders, etc.)
```

## 🛠️ Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The page auto-updates as you edit the files.

## 🚢 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
