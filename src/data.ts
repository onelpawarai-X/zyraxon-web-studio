export interface Service { icon: string; title: string; body: string }
export interface Step { n: string; title: string; body: string }
export interface Project { img: string; tags: string[]; title: string; body: string }
export interface Plan { name: string; price: string; note: string; features: string[]; featured?: boolean; badge?: string }
export interface Quote { text: string; name: string; role: string; initials: string }
export interface Faq { q: string; a: string }

export const services: Service[] = [
  {
    icon: "⚡",
    title: "Landing pages that convert",
    body: "A single page built to sell one thing. Sharp copy, real hierarchy, a clear call to action and a page that loads in under a second.",
  },
  {
    icon: "🧩",
    title: "React & Next.js apps",
    body: "Multi-page products with routing, forms, dashboards and a clean TypeScript codebase your next developer will thank you for.",
  },
  {
    icon: "🤖",
    title: "AI web apps",
    body: "Chat interfaces, generators and assistants wired to a real model, with streaming answers, saved history and a usable backend.",
  },
  {
    icon: "📱",
    title: "Pixel-perfect responsive",
    body: "Checked at 390px, 768px and 1440px. Nothing overlaps, nothing hides, nothing scrolls sideways on a phone.",
  },
];

export const steps: Step[] = [
  { n: "01", title: "Brief", body: "You send the goal, the pages you need and any brand assets. Ten minutes is enough to start." },
  { n: "02", title: "Design", body: "I send a first screen and the type and colour system before writing a line of the final build." },
  { n: "03", title: "Build", body: "Real React or Next.js code, responsive at every width, tested in a browser — not a template." },
  { n: "04", title: "Ship", body: "Deployed to a live URL, source handed over, and one week of free fixes after delivery." },
];

export const projects: Project[] = [
  {
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
    tags: ["Next.js", "Landing"],
    title: "Northwind — SaaS launch page",
    body: "A dark, gradient-led product page with pricing, an interactive demo and a 0.9s load time on mobile.",
  },
  {
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Dashboard"],
    title: "Pulse — analytics dashboard",
    body: "Charts, filters and saved views over a typed API layer, with keyboard navigation throughout.",
  },
  {
    img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80",
    tags: ["TypeScript", "AI"],
    title: "Scribe — AI writing studio",
    body: "Streaming answers, prompt presets and an export pipeline, built on a real model endpoint.",
  },
];

export const plans: Plan[] = [
  {
    name: "Starter",
    price: "$79",
    note: "One-page site, 3-day delivery",
    features: ["1 responsive landing page", "Up to 5 sections", "Contact form", "Basic SEO tags", "2 rounds of revisions"],
  },
  {
    name: "Growth",
    price: "$189",
    note: "Multi-page site, 5-day delivery",
    features: ["Up to 5 pages", "Custom design system", "Animations & interactions", "Blog or CMS-ready", "Speed & SEO pass", "4 rounds of revisions"],
    featured: true,
    badge: "Most popular",
  },
  {
    name: "Studio",
    price: "$399",
    note: "Web app, 7-day delivery",
    features: ["React or Next.js app", "Auth & database wiring", "Dashboard or AI feature", "TypeScript codebase", "Deployment included", "Unlimited revisions for 7 days"],
  },
];

export const quotes: Quote[] = [
  {
    text: "The page was live in four days and our sign-ups doubled in the first week. Clean code, no surprises.",
    name: "Daniel R.",
    role: "Founder, Northwind",
    initials: "DR",
  },
  {
    text: "I sent a rough sketch and got back something better than the mockup I had paid a designer for.",
    name: "Ayesha K.",
    role: "Marketing lead",
    initials: "AK",
  },
  {
    text: "Everything was responsive on the first try, and the handover notes meant our team could keep building.",
    name: "Marco T.",
    role: "CTO, Pulse",
    initials: "MT",
  },
];

export const faqs: Faq[] = [
  {
    q: "How fast can you deliver?",
    a: "A one-page site is usually ready in 3 days, a multi-page site in 5, and a full web app in 7. If you have a deadline, say it in the first message and I will confirm before you order.",
  },
  {
    q: "Do I get the source code?",
    a: "Yes. Every delivery includes the full repository — TypeScript source, styles, assets and a README that explains how to run and deploy it.",
  },
  {
    q: "Will it work on phones?",
    a: "Always. Every page is checked at 390px, 768px and 1440px before delivery, and I fix anything that overlaps or hides at any width.",
  },
  {
    q: "What do you need from me to start?",
    a: "The goal of the site, the sections or pages you want, any logo or brand colours, and one reference site you like. If you have none of that, I will propose a direction.",
  },
  {
    q: "What if I do not like the first version?",
    a: "You get revision rounds with every package. I would rather rebuild a section than ship something you are not proud to show.",
  },
];

export const marquee: string[] = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Node",
  "Vite",
  "Figma",
  "Vercel",
  "Cloudflare",
  "Stripe",
];
