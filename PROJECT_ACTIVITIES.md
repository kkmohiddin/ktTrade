# KtTrading Project Activities

## Project overview

KtTrading is an Angular 19.2 application configured with client-side routing, server-side rendering (SSR), and client hydration. It has a shared master layout and a Purchase screen with a local purchase-order entry and review flow.

## Activities currently present

| Area | Current status | Notes |
| --- | --- | --- |
| Application bootstrap | Implemented | `src/main.ts` bootstraps the standalone `AppComponent` with the application configuration. |
| Master layout | Implemented | `src/app/app.component.html` provides the header, account display, side navigation, content outlet, and footer. |
| Routing | Implemented | `/` redirects to `/login`; the Sign in link opens `/purchase`, Logout returns to `/login`, and Purchase, Sale, and Report menu items open their corresponding screens. These are UI routes only, without authentication. |
| Login UI | Implemented (static UI only) | `src/app/Login/login-trade/login-trade.component.html` presents a sign-in form and a nature illustration. Sign in and Logout are route links; no credentials are checked and no session is created. |
| Purchase order UI | Implemented (local UI only) | `src/app/Purchase/purchase/purchase.component.html` includes a purchase-order list, company selector, data-entry step, and review step. PO number and date are generated locally; subtotal, 18% GST, and total are calculated in the UI. |
| Company and payment details | Display-only placeholders | The review step shows the selected company and payment gateway section. Company profile details and gateway settings are not connected or configured. |
| Server rendering | Configured | The app has server bootstrap and Express/Angular SSR handling in `src/main.server.ts` and `src/server.ts`. No application API endpoints are defined. |
| Client hydration | Configured | `src/app/app.config.ts` provides router setup, zone event coalescing, and hydration with event replay. |
| Unit tests | Starter tests present | `src/app/app.component.spec.ts` contains the original starter component assertions. |
| Styling | Implemented | Component styles provide the responsive master layout and feature screens. A standalone HTML/CSS UI preview is also available under `public/`. |
| Static assets | Configured | Files under `public/` are included as build assets, including the favicon and standalone UI preview. |

## Feature areas found

The following feature areas are present:

- **Purchase** — UI for listing sample purchase orders and entering/reviewing a new PO. Values are held in component state only and are not saved.
- **Sale** — static UI mirroring the Purchase screen, with a sales register, sale-entry form, totals preview, and company/payment details. Controls do not save or calculate data.
- **Report** — UI for company and date-range filters, Purchase/Sales summary cards, sample register, and export controls. Filters and exports are visual only.

## Development and verification activities

The npm scripts in `package.json` provide these project activities:

| Activity | Command | Purpose |
| --- | --- | --- |
| Start development server | `npm start` | Runs `ng serve` for local development. |
| Build | `npm run build` | Runs the Angular production build. |
| Watch build | `npm run watch` | Rebuilds using the development configuration when source files change. |
| Run unit tests | `npm test` | Runs Angular's Karma test target. |
| Serve built SSR app | `npm run serve:ssr:KtTrading` | Starts the generated server bundle from `dist/kt-trading/server/server.mjs`. Build first. |

Angular CLI is configured with development and production build settings. Production builds enable output hashing and enforce bundle/style size budgets. No end-to-end testing framework is configured in the project.

## Not present in the inspected source

- Sale and report data persistence and business logic
- Trading API integration, backend services, or data persistence
- Functional report filtering, pagination, sorting, and export
- Company profile records and live payment gateway configuration
- Feature-specific tests

This inventory reflects the source files present at the time it was written; update it as features are added.
