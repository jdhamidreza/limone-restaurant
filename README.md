# Little Lemon Booking App

Meta Front-End Developer Capstone submission. A responsive React single-page app that lets guests book a table at the Little Lemon restaurant, complete with validation, accessibility affordances, mock API calls, and automated unit tests.

## Features

- Booking form with accessible labels, inline validation, and helpful status messaging
- Dynamic availability that updates when the selected date changes
- Mock API layer that simulates fetching times and persisting reservations
- Live session summary showing the five most recent bookings
- Responsive layout with semantic sections, keyboard-friendly controls, and focus states
- Vitest + Testing Library suite that verifies rendering, validation, and submission behavior

## Getting started

```bash
git clone <this-repo-url>
cd little-lemon
npm install
npm run dev
```

Visit `http://localhost:5173` to use the app. Update environment variables via `.env` if you change ports.

## Testing

```bash
npm test        # Run the Vitest suite once
npm run test:watch
```

## Project structure

- `src/components` – UI building blocks (form, hero, summary, etc.)
- `src/hooks` – hooks such as `useAvailableTimes`
- `src/services` – mock reservation APIs
- `src/types` – shared TypeScript types
- `src/utils` – helpers for validation and formatting
- `src/components/__tests__` – unit tests with React Testing Library

## Accessibility & responsiveness

- Every input has an associated `<label>` plus `aria-*` attributes for errors
- Form and status messages announce through `role="status"` where needed
- Focus-visible styles are preserved for keyboard users
- Layout collapses to a single column on smaller screens

## Deployment

This is a standard Vite build. To create a production bundle:

```bash
npm run build
npm run preview   # optional smoke test of production build
```

Deploy the generated `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, etc.).

