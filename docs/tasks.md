# Tasks

Every change has a task ID here before it starts; branches, commits and PRs
carry it ([`CONTRIBUTING.md`](../CONTRIBUTING.md)). MayaSite tracks the same
work as its task P2.06.

## Index

| ID    | Title                                        | Status  | Done       |
| ----- | -------------------------------------------- | ------- | ---------- |
| P1.01 | Repository, package and release process      | done    | 2026-10-31 |
| P1.02 | Header, footer, logo and theme from MayaSite | done    | 2026-10-31 |
| P1.03 | Release v1.0.0 with its tarball              | done    | 2026-11-02 |
| P1.04 | Text sizes and radii of the shell's own      | done    | 2026-11-02 |
| P1.05 | «فروشگاه» in the menu                        | dropped |            |
| P1.06 | Header fits 320 px phones                    | done    | 2026-11-02 |
| P1.07 | Logo in line with the menu                   | done    | 2026-11-02 |
| P1.08 | Maya's years in the footer                   | done    | 2026-11-02 |
| P1.09 | Maya began in 1391                           | done    | 2026-11-02 |
| P1.10 | «پنل کاربری» in the header                   | done    | 2026-12-09 |
| P1.11 | Maya began in 1390                           | done    | 2026-12-31 |

## Phase 1 — First release

### P1.01 Repository, package and release process

- Public repository, as the owner decided on 2026-10-31: MayaShop's servers
  and builds have no GitHub token, so they install a release's tarball by URL.
- `@wikipanel/maya-shell`: ESM and types built by `tsc`, React 19 as a peer
  dependency, no other dependency. CI checks formatting, types, the tests and
  the package contents.

### P1.02 Header, footer, logo and theme from MayaSite

- The header and footer of MayaSite v1.0.21 as React components, on `shell-*`
  tokens so they never collide with the page's theme.
- What MayaShop asked for on 2026-10-31: relative site links, a prop for the
  main button (the shop's «پنل کاربری»), a link component prop, a support
  control that can be a button, a phone menu without JavaScript, no browser
  API on import or render, a few kilobytes.
- Tests render every component in Node and check the props and the size.

### P1.03 Release v1.0.0 with its tarball

- Tag `v1.0.0` and a GitHub release with `wikipanel-maya-shell-1.0.0.tgz`.

### P1.04 Text sizes and radii of the shell's own

- Asked by MayaShop (2026-11-02): its theme clears Tailwind's text and radius
  scales, so `text-sm`, `text-base` and `rounded-*` were missing or
  different in the shop. `theme.css` adds `--text-shell-sm`, `-base` and
  `-xl` (with Tailwind's unitless line heights) and `--radius-shell-xl`,
  `-2xl` and `-3xl` with Tailwind's values, the markup uses them, and a test
  fails on any colour, text size or radius class from Tailwind's own scales.
  Released as v1.0.1.

### P1.05 «فروشگاه» in the menu

- Dropped (owner, 2026-11-02): the header's «خرید اشتراک» button already
  opens the shop. PR #3 was closed without a release.

### P1.06 Header fits 320 px phones

- At 320 px the header was 27 px wider than the screen, so every page
  scrolled sideways. Below 370 px the main button now hides its icon and
  uses `px-3`; measured on MayaSite at 320, 340, 359, 360, 375 and 768 px
  with no overflow (31 px to spare at 360 px). Released as v1.0.2.

### P1.07 Logo in line with the menu

- The owner saw the header's logo sit higher than the menu (2026-11-02).
  The logo's link was a block holding a line of text, so a line box with
  room for descenders hung under the logo: on MayaSite at 1024 px the link
  was 47.6 px tall, the logo 36 px at its top, and the logo's middle 5.8 px
  above the header's. The link is now a flex box as tall as the logo, so the
  logo is centred like the menu.

### P1.08 Maya's years in the footer

- Maya began in ۱۳۹۰ (owner, 2026-11-02), so the copyright line reads
  «© ۱۳۹۰–۱۴۰۵ مایا وی‌پی‌ان. همه حقوق محفوظ است.». `foundedYear` is the
  first year and `SiteFooter`'s new `since` prop can change it; when both
  years are the same, one is shown. Released with P1.07 as v1.0.3.

### P1.09 Maya began in 1391

- The owner corrected Maya's first year to ۱۳۹۱ (2026-11-02), just after
  v1.0.3 was released with ۱۳۹۰. `foundedYear` is «۱۳۹۱», so the footer reads
  «© ۱۳۹۱–۱۴۰۵ مایا وی‌پی‌ان. همه حقوق محفوظ است.». Released as v1.0.4.

### P1.10 «پنل کاربری» in the header

- The owner asked for the shop's user panel to be reachable from the site's
  home page, at the top left by «پشتیبانی آنلاین» (2026-12-09); until then a
  customer had to open the shop first. Then the owner had «پشتیبانی آنلاین»
  taken out of the header: the menu has «پشتیبانی», and the site's chat
  button is on every page.
- `SiteHeader` takes `secondaryAction`, a button before the main one in the
  look of the site's secondary buttons (white, a `#ddd6ea` border) that the
  phone menu lists too (below 640 px the bar has no room for it), and
  `support: null`, which leaves the support control out of the bar and the
  phone menu. Next to support the secondary button shows only its icon below
  xl; without support, only on tablets (md to lg).
- With a secondary button the main button drops its icon from md to lg and
  both use less padding there. Measured on MayaSite with `support: null`:
  8.6 px to spare at 768 px with a 15 px scrollbar (the bar was 29 px too
  wide with both icons), 131 px at 640, 31 px at 1024 and 206 px from 1280 px
  up; phones are unchanged. Released as v1.1.0.

### P1.11 Maya began in 1390

- The owner asked for ۱۳۹۰ as Maya's first year instead of ۱۳۹۱ (2026-12-31;
  P1.09 had made it ۱۳۹۱). `foundedYear` is «۱۳۹۰», so the footer reads
  «© ۱۳۹۰–۱۴۰۵ مایا وی‌پی‌ان. همه حقوق محفوظ است.». Nothing else changes.
  Released as v1.1.1.
