# Portfolio — Next.js + Framer Motion + Lenis

A modern, dark-themed developer portfolio built with Next.js 14 (App Router), Tailwind CSS, Framer Motion, and Lenis smooth scrolling.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run Locally

```bash
# 1. Clone or unzip the project
cd portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 📁 Folder Structure

```
portfolio/
├── app/
│   ├── globals.css         # Global styles, CSS variables
│   ├── layout.tsx          # Root layout (Lenis, Navbar, ChatBot)
│   └── page.tsx            # Main page (all sections)
├── components/
│   ├── sections/
│   │   ├── Hero.tsx        # Hero section
│   │   ├── About.tsx       # About section
│   │   ├── Skills.tsx      # Skills grid with bars
│   │   ├── Projects.tsx    # Project cards
│   │   └── Contact.tsx     # Contact + resume download
│   └── ui/
│       ├── Navbar.tsx      # Sticky top navbar
│       ├── ChatBot.tsx     # Floating AI assistant
│       ├── CursorGlow.tsx  # Mouse glow effect
│       └── SmoothScroll.tsx # Lenis wrapper
├── lib/
│   └── useScrollAnimation.ts  # Scroll-triggered animation hook
├── public/
│   └── resume.pdf          # ← Add your resume here!
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

---

## ✏️ Customization

### Personal Info
Edit these files to add your real info:
- **`components/sections/Hero.tsx`** — Name, subtitle, description, stats
- **`components/sections/About.tsx`** — Bio, tech stack chips
- **`components/sections/Skills.tsx`** — Skill names and percentages
- **`components/sections/Projects.tsx`** — Project titles, descriptions, GitHub links
- **`components/sections/Contact.tsx`** — Email, GitHub URL, LinkedIn URL
- **`components/ui/ChatBot.tsx`** — AI responses (or connect to real API)

### Resume
Drop your `resume.pdf` into the `public/` folder.

### Real AI Chatbot API
In `ChatBot.tsx`, replace the `getResponse()` function with a real API call:

```typescript
const response = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({ message: text }),
})
const data = await response.json()
return data.reply
```

---

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect your GitHub repo at vercel.com for auto-deployments
```

---

## 🎨 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 14.x | Framework (App Router) |
| Tailwind CSS | 3.x | Utility-first styling |
| Framer Motion | 11.x | Animations |
| Lenis | 1.x | Smooth scrolling |
| TypeScript | 5.x | Type safety |
| Lucide React | latest | Icons |

---

## 📄 License

MIT — feel free to use as your own portfolio.
