# Ridza Portfolio

One-page portfolio for Ridza Kalimanto, a freelance web developer building practical business software.

## Stack

- Next.js, React, and TypeScript
- Tailwind CSS
- `next-themes` for light and dark themes

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Content and configuration

Portfolio copy, projects, services, experience, contact values, and availability are centralized in [`content/portfolio.ts`](content/portfolio.ts).

Set `portfolioContent.availability.status` to `"open"`, `"limited"`, or `"unavailable"`. The hero and contact section derive their labels and styling from that one value.

Replace these placeholders before deployment:

- `REPLACE_WITH_WHATSAPP_NUMBER` with the WhatsApp number in international format; the URL helper normalizes it to digits.
- `REPLACE_WITH_EMAIL_ADDRESS` with the contact email address.

Replace the Komo POS placeholder in `content/portfolio.ts` with a real screenshot path when an approved screenshot is available. The current AlignCV image is [`public/align-cv.png`](public/align-cv.png).

## Deployment

Deploy as a standard Next.js application on a host that supports Next.js server builds. Confirm the canonical domain, social preview asset, contact placeholders, and production build before publishing.
