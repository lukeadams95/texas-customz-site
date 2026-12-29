# Texas Customs and Accessories website

A static [Astro](https://astro.build) build of the Texas Customs homepage design exported from Claude Design. It has 12 pages, a shared header and footer, and a small amount of vanilla JS.

## Commands

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm install`     | Install dependencies (Node 22.23+)   |
| `npm run dev`     | Dev server at http://localhost:4321  |
| `npm run build`   | Static site in `dist/`               |
| `npm run preview` | Serve the built `dist/` locally      |

Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages). Set the host's Node version to 22.

## Where things live

```
src/
  data/site.ts          Phone, address, hours, socials, nav + service lists (edit once, used everywhere)
  data/work.ts          Our Work projects + categories
  data/services.ts      Everything on the Trucks & SUVs and RVs & Trailers pages
  data/casita.ts        Casita & off-road camper builds: prices, options and FAQs
  data/faq-schema.json  FAQPage structured data (FAQ page only)
  layouts/Base.astro    <head>, SEO meta, LocalBusiness schema, header/footer wrapper
  components/
    Header.astro        3-tier desktop header, mega-menus, mobile header + menu
    Footer.astro        Footer + mobile sticky call bar
    WorkGallery.astro   Filterable gallery + lightbox
    sections/           Sections shared by many pages (service hero, CTA banner, review spotlight, ...)
  pages/                One file per URL (trucks-suvs and rvs-trailers list every service)
  scripts/site.ts       Menus, accordions, form prefill/submit, gallery
  scripts/forms.ts      Form delivery hook (see below)
  styles/global.css     Brand tokens, hover classes, responsive layout values
public/uploads/         Images
project/, chats/        Original Claude Design handoff (reference only, not built)
```

### Styling approach

The page markup keeps the prototype's inline styles, so the site matches the design exactly. Values that change with screen size are CSS variables (for example `padding: var(--sidePad)`). They are defined mobile-first in the "Responsive layout values" block of `global.css`, with breakpoints at 640 / 760 / 900 / 1024 / 1100px. Hover and focus states are the `hv-*` and `fc-*` classes in the same file.

### URLs and query params

- `/request-a-quote/?vehicle=RV&service=rv-roof#quote-form` pre-selects the form. The homepage hero dropdown and every service page's call buttons use this. Casita builds also pass `&build=roamer-air` to name the build in Project Details.
- `/our-work/?category=trailers` pre-selects a gallery filter.

## Forms

The Schedule a Phone Call (`/request-a-quote/`) and Contact forms validate, then show their thank-you state, but **they don't send anything yet**. To connect Resend, add a server endpoint and call it from `sendForm()` in `src/scripts/forms.ts`. The file has instructions. Keep the API key on the server.

## Content still to supply

- Photo placeholders (striped blocks with `[ ... ]` labels) mark spots waiting for real shop photos.
- Social links in `src/data/site.ts` were copied from the design. Confirm them with the client.
