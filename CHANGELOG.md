# Changelog

Every release is a tag with its `npm pack` file attached to the GitHub
release.

## v1.1.1 — 2026-12-31

- Maya began in ۱۳۹۰, not ۱۳۹۱ (the owner): `foundedYear` is «۱۳۹۰» and the
  footer reads «© ۱۳۹۰–۱۴۰۵ مایا وی‌پی‌ان» (P1.11).

## v1.1.0 — 2026-12-09

- `SiteHeader` takes `secondaryAction`, a quieter button before the main one
  that the phone menu lists too, and `support: null`, which leaves «پشتیبانی
  آنلاین» out of the header (the menu has «پشتیبانی»). The site uses both:
  «پنل کاربری» (`panelAction`) stands where «پشتیبانی آنلاین» was, with its
  label except on tablets (md to lg), where the main button also drops its
  icon so the menu still fits at 768 px. Next to support, the secondary button
  shows only its icon below xl. Without these props nothing changes (P1.10).
- `theme.css` adds `--color-shell-surface-border-strong` and
  `--color-shell-accent-border`, the borders of the site's secondary buttons.

## v1.0.4 — 2026-11-02

- Maya began in ۱۳۹۱, not ۱۳۹۰ (the owner corrected it): `foundedYear` is
  «۱۳۹۱» and the footer reads «© ۱۳۹۱–۱۴۰۵ مایا وی‌پی‌ان» (P1.09).

## v1.0.3 — 2026-11-02

- The header's logo is centred with the menu; it sat 5.8 px higher, above an
  empty line box (P1.07).
- The footer's copyright line gives Maya's years: «© ۱۳۹۰–۱۴۰۵ مایا
  وی‌پی‌ان». `SiteFooter` takes `since` (the first year, `foundedYear` by
  default); `foundedYear` is exported (P1.08).

## v1.0.2 — 2026-11-02

- Below 370 px the header's main button drops its icon and some padding, so
  the header fits phones down to 320 px wide; it overflowed by 27 px there.
  From 370 px up nothing changes.

## v1.0.1 — 2026-11-02

- The text sizes and corner radii are the shell's own (`text-shell-sm`,
  `-base`, `-xl`, `rounded-shell-xl`, `-2xl`, `-3xl` in `theme.css`), with
  Tailwind's default values, so a page whose theme clears Tailwind's text or
  radius scale (MayaShop) shows the shell as the site does. No change to the
  API or to the site's look.

## v1.0.0 — 2026-11-02

First release, the header and footer of MayaSite v1.0.21.

- `SiteHeader`: the logo, the menu (from tablet width up, compact up to lg),
  «پشتیبانی آنلاین» and the main button; a `<details>` menu on phones.
- `SiteFooter`: the logo and tagline, three link columns, the main and support
  buttons from sm up, the copyright line and the contact links.
- `Logo`, the site's links and contacts as data, `shopAction` and
  `panelAction`.
- Props for the main button (`action`), support (`support`: a link with data
  attributes, or a button with `onSupport`) and the link component
  (`linkComponent`).
- `theme.css` with the `shell-*` colours and shadows.
