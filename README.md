# Velmora Salon

A bilingual (English and Arabic) landing page for a hair salon, with a full right-to-left layout.

**[Live demo](https://relooksalon.vercel.app/)**

> Concept demo. Velmora Salon is fictional, and the reviews and contact details are placeholders.

| English | Arabic |
|---|---|
| ![Home page in English](docs/home-en.jpg) | ![Home page in Arabic, laid out right to left](docs/home-ar.jpg) |

## Features

- Switches between English and Arabic without a page reload, and remembers the choice in the browser
- Mirrors the whole layout for Arabic, including floating cards and hover movement
- Scroll-in and floating animations with Framer Motion
- Services, gallery, booking steps, reviews, FAQ accordion and location sections
- Appointment form with loading and success states (front end only, nothing is sent)

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide icons

## Where things are

| File | What it holds |
|---|---|
| `app/page.tsx` | The full page, with the English and Arabic text side by side |
| `app/layout.tsx` | Fonts and page metadata |

## Run it locally

Needs Node.js 20.9 or newer.

```bash
git clone https://github.com/temoO-99/salon-relook-website.git
cd salon-relook-website
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` and `npm start` for a production build.

---

Built by [Hatem Mohamed](https://github.com/temoO-99) · [LinkedIn](https://www.linkedin.com/in/hatem-mohamed-4b5785175)
