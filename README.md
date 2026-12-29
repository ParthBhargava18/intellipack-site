# Intellipack Shrink Packaging Systems

Web application for [intellipack.in](https://intellipack.in) — showcasing shrink wrapping machines, Polyolefin (POF) shrink films, strapping machines, sleeve wrappers, and industrial support services with direct WhatsApp order and service enquiry workflows.

## Features

- **Product & Service Catalog:** Dedicated listing and detail pages with interactive image galleries, specifications, and industry tags.
- **WhatsApp Order & Service Form:** Dual-mode form (`Product Order / Quote` and `Service Request`) with validation, live message preview, modal quick-enquiry trigger, and clipboard fallback.
- **Responsive Design:** Mobile-first layouts across desktop, tablet, and phone viewports with accessible navigation and smooth scroll/accordion animations (`prefers-reduced-motion` supported).
- **SPA Hosting Ready:** Includes `public/.htaccess` rewrite rules for clean client-side routes on Apache/LiteSpeed hosting.

## Tech Stack

- **React 18** + **Vite 6**
- **React Router v6**
- **Lucide React** icons
- Custom CSS design system (no external UI framework overhead)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

The compiled static bundle is generated in `dist/`.

## Configuration

Update contact details, office hours, or the target WhatsApp number in [`src/config/siteConfig.js`](src/config/siteConfig.js):

```js
export const SITE_CONFIG = {
  whatsappNumber: '917011327665',
  whatsappDisplay: '+91-7011327665',
  // ...
};
```
