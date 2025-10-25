# Lunacal Assignment

This repository contains a small Next.js (App Router) project implementing a polished Sales Profile UI — a responsive profile and gallery interface built with React, Tailwind and a custom carousel component.

Key features

- Responsive two-column layout (left info panel, right content panel)
- About / Experiences / Recommended tabs
- Image gallery with a custom Carousel, keyboard and button navigation, and image upload support
- Small UI component set in `components/ui` (button, carousel)

Tech stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS (v4) + small utility libs
- Embla carousel (used by the carousel component)
- TypeScript

Quick start

1. Install dependencies

```bash
npm install
```

2. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

Build for production

```bash
npm run build
npm run start
```

Linting

```bash
npm run lint
```

Project layout (important files)

- `app/page.tsx` — main page and the SalesProfileUI component (tabs, gallery, image upload)
- `app/layout.tsx` — global layout for the app
- `components/ui/carousel.tsx` — Carousel, CarouselContent, CarouselItem and API types used by the gallery
- `components/ui/button.tsx` — shared button styles
- `lib/utils.ts` — small helper utilities

Customization notes

- The gallery in `app/page.tsx` seeds three sample images from Unsplash. You can upload additional images via the ADD IMAGE button (handled by a hidden file input). Uploaded images are read with FileReader and appended to the gallery.
- The Carousel exposes an API via `setApi` which the page uses to call `scrollPrev()` and `scrollNext()`.

Development tips

- Tailwind classes are used throughout; update `tailwind.config` if you need custom colors or breakpoints.
- If you add large images, consider resizing/optimizing them before bundling to speed up development builds.

Contributing

Small PRs and issues are welcome. If you add features, please include a short description and a screenshot or GIF demonstrating the change.

License

This project doesn't include an explicit license. Add a LICENSE file if you intend to open-source it.

---

If you'd like, I can also: add a better project description, a CONTRIBUTING guide, example screenshots, or CI/deploy instructions (Vercel). Tell me which and I'll update the README.
