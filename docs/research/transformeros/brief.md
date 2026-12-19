# TransformerOS auth screens — page brief

Source: https://design.transformeros.in/ (signed-out visitors are redirected to `/login`). Captured 2026-12-19.

## Route map

| Source | Local | Owner |
|---|---|---|
| `/` → 302 `/login` | `/` (renders sign-in directly) | `src/app/page.tsx` |
| `/login` | `/login` | `src/app/login/page.tsx` |
| `/forgot-password` | `/forgot-password` | `src/app/forgot-password/page.tsx` |
| `/register` (step 1 of 3) | `/register` | `src/app/register/page.tsx` |
| "Terms & design disclaimer" dialog | same dialog, all routes | `LegalDialog.tsx`, text in `legal-content.ts` |

Shared code: `src/components/sites/transformeros/` (`AuthShell`, `AuthForms`, `CoreDrawing`, `TankDrawing`, `transformeros.css`).
Assets: `public/sites/transformeros/fonts/fraunces-latin{,-ext}.woff2` (from `/assets/fraunces-latin-DihXLNYH.woff2`, `/assets/fraunces-latin-ext-CJcjJNj7.woff2`).

## Layout

- Grid `minmax(380px, 46%) 1fr`, full viewport height. Left: blueprint panel `#0b1729` with 120px/24px grid lines masked by a radial gradient. Right: `#f3f4f6`, card centred.
- ≤900px: single column, panel first, page scrolls.
- Type: Fraunces 500 for headings (h1 `clamp(24px, min(3.4vw, 5.2vh), 44px)`, card h2 30px); body is the `system-ui` stack; labels/eyebrows use the `ui-monospace` stack. Inter is preloaded by the source but not used on these screens.
- Login panel (sheet 1 of 2): step-lap core SVG, limbs rise in at 0.25/0.43/0.61s. Register panel (sheet 2 of 2): tank elevation SVG drawn stroke by stroke (`pathLength=1` dash animation, delays 0–2.7s, dimensions fade in at 3s).

## Behaviour

- Submit buttons are disabled until: login has username and password; reset and register have an email matching `x@y.z`.
- First field is autofocused.
- Terms dialog: opens from the panel footer; closes on ✕, Close and backdrop click; Escape does not close it (matches the source).
- Links: Forgot password → `/forgot-password`; Create an account → `/register`; Back to sign in / Sign in → `/login`. The brand links to `https://www.transformeros.in` (out of scope, left pointing at the source).

## Deliberate difference

The clone has no backend. Submitting a form sends nothing and shows an inline notice saying the clone is not connected. The source posts to its `/api/v1/auth/*` endpoints.
