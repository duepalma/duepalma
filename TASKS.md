# DUE development backlog

## 2026-12-14 — first intensive pass
- [x] Read project brief, current source and compare against main (5 initial commits).
- [x] Add original SVG pasta illustration and responsive editorial hero styling. Temporary illustration, not photography.
- [x] Restructure localized navigation and price-free menu section; category headings only pending approved dishes.
- [ ] Populate approved dishes and translations before launch.
- [ ] Add reservation domain logic and tests (10 guests per evening, confirmed rules only).
- [ ] Add persistent booking storage and protected staff area; require approved infrastructure and credentials before production.
- [ ] Replace illustration with approved real pasta photography.
- [ ] Run dependency install, production build, accessibility and mobile browser checks in a suitable environment.
- [ ] Owner approval before deployment, payments or merge to main.

Validation: source reviewed; build and browser tests not executed. No production changes.

## Second pass — 2026-12-14
- Added DE/EN/ES navigation, three menu categories and reservation links, responsive header and menu styles.
- Static source checks passed: section targets, three language entries, no currency symbols, mobile breakpoint. No Next.js build or browser test performed.
- Next: implement isolated reservation capacity logic with tests; do not accept real bookings until persistence and authentication are approved.
