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

## Fifth pass — 2026-12-14
- Drafted private PostgreSQL schema, closed-by-default service dates, ten uniquely numbered seats per date, atomic reserve/cancel functions with per-evening row locks and rollback on insufficient capacity. No customer data fields or public grants. No infrastructure provisioned.
- Added rollback-only SQL integration test for capacity, failed booking rollback, cancellation and seat reuse. Read back both SQL files. PostgreSQL executable unavailable locally; SQL tests and concurrent-session tests NOT executed.
- Before production: restrict direct table writes, establish least-privilege server role and authenticated staff authorization, test concurrent requests and retries/idempotency, approve opening rules and privacy/retention. The seat allocation constraint alone does not ensure reservation metadata consistency if privileged writers bypass functions.
- Next: staff authentication architecture and fail-closed server-side access; keep public preview non-bookable. No deployment or merge.

## Sixth pass — 2026-12-14
- Added server-rendered /staff route, fail-closed identity resolver and staff policy, six unit test cases, and security integration checklist. Read back route and policy from GitHub. No provider, customer data or mutation endpoints; all visitors denied by design.
- Tests authored but not executed in this pass; Next build and browser checks remain outstanding. Staff role is a proposed server-controlled role, not a configured account.
- Next: run available unit tests and build, then improve public visual design and accessibility while identity/database provisioning remains blocked. No deployment or merge.

## Seventh pass — 2026-12-14
- Added localized keyboard skip link and focusable main landmark; mobile header now occupies normal document flow to avoid overlapping hero content, with wrapping navigation and 44px language targets.
- Read back both files: 6/6 static assertions passed. No browser, dependency install, Next build or unit test execution in this pass. Visual behavior still needs real viewport checks.
- Next: run existing unit tests and production build in an available runtime; check 320px/mobile and keyboard navigation. Replace temporary SVG with approved photography when available. Keep booking preview and staff access fail-closed. No deployment or merge.

## Eighth pass — 2026-12-14
- Created a self-contained offline HTML reconstruction of the current public page for owner review (delivered separately, not a Next.js export). Uses equivalent localized copy, responsive styling and simplified SVG artwork; no booking submission or external requests.
- Chromium/Playwright executed on the reconstructed HTML at 320, 390 and 1440px: language switching, horizontal overflow, first keyboard focus, date and ten-person selection, and absence of JS errors passed at all three widths. Screenshots captured. Browser file navigation blocked by environment; used set_content instead.
- Actual Next.js build remains blocked: next executable missing, offline npm cache lacks dependencies, GitHub DNS unavailable in local runtime. No actual Next.js browser or staff route tests claimed. No production changes.
- Next: obtain approved photography and a runtime with dependencies, run actual npm test/build and browser checks; keep booking and staff fail-closed. No deployment or merge.

## Ninth pass — 2026-12-14
- Reviewed project brief, current public components and staff policy; branch was 31 commits ahead of main before this pass. Prior offline preview and browser checks are recorded above.
- Persist explicit language selection in browser localStorage only; default remains English, invalid stored values ignored, unavailable storage handled without blocking navigation. No personal data or network requests added.
- Read back committed source and checked language allowlist against six values in JavaScript. Actual React hydration, storage failure and reload behavior still require browser tests on the Next.js application. No build or deployment in this pass.
- Next: actual Next.js build and browser checks when dependencies available; verify language persistence and blocked storage. Approved photography/menu and production infrastructure remain outstanding.

## Tenth pass — 2026-12-14
- Reviewed project brief, public page, reservation and staff modules; branch was 33 commits ahead of main. Extracted Palma calendar date helper and refresh minimum date every 30 seconds and on window focus, with effect cleanup. No booking submission enabled.
- Four reproduced JavaScript timezone boundary checks passed (winter and summer midnight); added corresponding Node tests, not executed via npm. Read back updated component. Actual Next build/browser tests remain outstanding; no new visual preview or deployment in this pass.
- Next: actual dependency installation/build and browser checks when runtime permits; otherwise continue independent accessibility and test work. Verify midnight rollover and language persistence in real browser. No merge or paid services.

## Eleventh pass — 2026-12-14
- Reviewed project brief, public page, reservation UI, CSS and all three domain modules and tests; branch was 37 commits ahead of main.
- Added exhaustive valid party-size/capacity matrix (110 combinations). Executed locally reproduced domain source and test files with Node 22.16: 16/16 tests passed, including staff policy and Palma date boundaries. Read back committed reservation test.
- GitHub clone still blocked by DNS in local runtime; npm cache has no Next.js package. Actual Next build/browser preview not executed. No new visual preview, deployment or external costs.
- Next: actual build and browser tests when dependencies become available; otherwise improve independent accessibility and validation. Keep staff and booking fail-closed.

## Twelfth pass — 2026-12-14
- Reviewed project brief, public page, CSS, reservation component and domain tests; branch 39 commits ahead of main before changes.
- Added localized invalid/past-date feedback, aria-invalid and conditional error description. Five isolated JavaScript date-state checks passed; React/browser integration not tested.
- Next: actual Next.js build and browser preview remain blocked by previously documented missing dependencies; verify date error behavior and language switching in browser when available. No deployment, payments or merge.

## Thirteenth pass — 2026-12-14
- Reviewed project brief, public page, layout, reservation component, CSS and branch comparison (41 commits ahead before changes). Added finite cinematic spotlight/zoom entrance and delayed typography, Bordeaux gradients and reduced-motion override. Read back CSS; four source markers verified. Commit 9c35016a63d351efba49e4b4935b2ea0087fde65.
- Separately revised the owner's standalone cinematic HTML concept: correct English document language, 1–10 guest selection, reduced-motion fallback. Chromium checks at 320, 390, 1440px: no horizontal overflow or JS errors; demo form confirms no booking. This is not a Next.js export; illustrative pasta and example menu/times remain provisional. Browser tests used set_content.
- npm registry DNS still fails (EAI_AGAIN); no actual Next.js build or browser test. No paid media generated. Next: integrate scroll-driven scenes progressively, verify actual build when dependencies available, and replace illustration only with approved assets. No deployment, payments or merge.

## Fourteenth pass — 2026-12-14
- Reviewed project brief, README, page/layout, CSS, package and latest commit. Added continuous Bordeaux canvas, removed decorative borders, progressive scroll-linked heading motion with reduced-motion guard. Commit 461ff3e7a05204da594613f0323db8fab33c9cc2.
- Read-back CSS suffix verification: passed. Actual browser/build not executed in this pass. Existing standalone preview is not a Next.js export. Next: verify gradients and iPhone Safari behavior in actual runtime; integrate approved media and curtain with fail-open fallback. No deployment, payments or merge.

## Fifteenth pass — 2026-12-14
- Reviewed project brief, README, page/layout, CSS, package and branch head. Added decorative CSS velvet panels behind concept text, scroll-linked where supported, open by default elsewhere and for reduced motion. No pointer interception or text overlay. Commit 1c773e7a49c945c138127f5f55a6cab9f2d17a5b.
- CSS read-back exact suffix check: passed. No actual build or browser test in this pass; iPhone behavior unverified. CSS illustration is not real velvet footage. Next: test actual app in browser, integrate approved media, and verify fallback on Safari. No deployment, payments or merge.

## 2026-12-15 — reservation calendar privacy
- Reviewed project brief, backlog, latest three commits, booking validation, payment policy, extras, table allocation and calendar source. Existing extras preview commits verified.
- Removed guest names and individual table identifiers from calendar output (ea4d3d7); added four regression tests (77f2a923). Read-back verified; tests not executed in this pass.
- Calendar remains an isolated serializer, not a deployed feed. Next: execute unit tests, use UTC event timestamps or valid VTIMEZONE, implement revocable token storage and authenticated endpoint only after infrastructure approval. Pending holds, atomic confirmation, persistent phone/extras and concurrent database tests remain open. No design change, deployment or payment.

## 2026-12-15 — calendar timezone correction
- Reviewed PROJECT, README, backlog, package, latest three commits and reservation/calendar source. Calendar now emits UTC DTSTART with Palma offset, avoiding missing VTIMEZONE (0d9c80f); updated regression tests for winter, summer and invalid dates (efbfcfa). Both files read back exactly.
- Node 22.16: 13 isolated assertions on reproduced conversion helper passed, including all three arrival slots on winter, summer and both DST transition dates, plus invalid date. Full repository test suite, build, browser and Apple Calendar integration not executed. No new preview.
- Next: persistent per-evening table allocations and expiring holds; revocable feed endpoint, staff authentication and Stripe test integration remain open. No design change, deployment, external calendar access or payments.
