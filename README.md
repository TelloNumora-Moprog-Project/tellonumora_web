# TelloNumora website

A responsive Next.js App Router landing page for the TelloNumora Android app concept. It uses Bootstrap 5 for layout/utilities and custom CSS for the visual design.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Add your real Android APK

Put your signed release APK in `public/` and name it `tellonumora.apk`, or change the download link in `app/page.js` to your actual release URL. The current file does not include an APK, so the download link is a placeholder.

## Customize before publishing
- Update app copy, feature descriptions, support email, and footer links.
- Create real `/privacy` and `/terms` pages before launch.
- Replace the sample caller names and phone numbers in the decorative phone mockup.
- Add your real backend/API for caller identification and number lookup. This frontend is a marketing/download site only; it does not implement Getcontact-like number lookup, caller ID, spam databases, or contact syncing.
- Make sure contact uploads, number lookups, and caller data processing have a lawful basis, clear notice, security controls, and user consent where required.

## Stack
- Next.js App Router
- React
- Bootstrap 5.3
- Bootstrap Icons
- Custom responsive CSS
