# DUE development backlog

## 2026-12-14 — first intensive pass
- [x] Read project brief, current source and compare against main (5 initial commits).
- [x] Add original SVG pasta illustration and responsive editorial hero styling. Temporary illustration, not photography.
- [x] Restructure localized navigation and price-free menu section; category headings only pending approved dishes.
- [ ] Populate approved dishes and translations before launch.
- [x] Add reservation domain logic and tests (10 guests per evening, confirmed rules only).
- [ ] Add persistent booking storage and protected staff area; require approved infrastructure and credentials before production.
- [ ] Replace illustration with approved real pasta photography.
- [ ] Run dependency install, production build, accessibility and mobile browser checks in a suitable environment.
- [ ] Owner approval before deployment, payments or merge to main.

Validation: source reviewed; build and browser tests not executed. No production changes.

## Second pass — 2026-12-14
- Added DE/EN/ES navigation, three menu categories and reservation links, responsive header and menu styles.
- Static source checks passed: section targets, three language entries, no currency symbols, mobile breakpoint. No Next.js build or browser test performed.
- Next: implement isolated reservation capacity logic with tests; do not accept real bookings until persistence and authentication are approved.

## Third pass — 2026-12-14
- Added pure nightly capacity logic, confirmed/cancelled status handling, strict date and guest validation, and five unit tests. Local Node execution of reproduced source: 5 passed, 0 failed. GitHub files read back; full Next build not run.
- Added npm test script. No public booking endpoint or real bookings enabled.
- Next: build localized reservation UI in explicit preview mode; no customer data collection. Define opening days, booking times and cancellation policy only after owner approval. Production requires atomic persistent capacity enforcement and staff authentication; pure functions alone do not prevent concurrent overbooking.

## Fourth pass — 2026-12-14
- [x] Localized reservation preview with date and 1–10 guests, Palma-local minimum date, accessible live selection summary and responsive controls. Explicitly no real availability, submission, persistence or personal data collection.
- Read back committed files; six static checks passed (integration, languages, no submission/storage, capacity constant, mobile CSS, timezone). Browser/build not executed. Default party size two is a preview-only choice.
- Next: design atomic database schema and booking transaction, with tests and no external provisioning; then staff authentication architecture. Keep preview non-bookable until opening rules, persistence, authentication and owner approval are ready.
