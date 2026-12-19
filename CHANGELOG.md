# CHANGELOG

## Unreleased

- Removed the theme-owned alternate-login URL, fallback credentials, and strict
  login blocking; standard WordPress login and host/security-stack 2FA are now
  the supported authentication path.
- Removed the remaining theme-owned security utility controls for generator
  meta removal, XML-RPC disabling, and global REST CORS headers; deployment
  security policy now belongs to the hosting/security stack.
- Removed the remaining slide-in missing-element console error and migrated the
  retired settings through a multisite-safe cleanup.
- Added multisite-safe migration support for retired custom-login settings.
- Added settings defaults/types/sanitization and made explicit opt-outs
  authoritative for retained utilities settings.
- Suppressed FlexLine-owned OG/description output when Yoast or Rank Math owns
  overlapping metadata.
- Replaced block parsing for site-logo metadata fallback with WordPress
  `custom_logo` and site-icon fallbacks.
- Improved slide-in focus trapping, teardown, trigger focus restoration, and
  header-less template guards.
- Improved slider accessibility with `prefers-reduced-motion`, live status for
  user-triggered changes, and inactive-slide focus management.
- Removed unconditional runtime work including the empty global JS enqueue,
  universal featured-image preload, and production Query Loop logging.
- Cleaned block visibility inspector labels so breakpoint ranges appear only on
  secondary help text.
- Documented that Web4SL directory/floor-plan pattern rendering is plugin-owned
  and depends on fragment-local WordPress style-engine output.
- Documented the deferred `primary-terms.php` structural refactor plan in
  `docs/primary-terms-structural-debt-plan.md`; the current file mixes hook,
  synchronization, admin, REST/query, helper, and WP-CLI responsibilities and
  should be split only after regression coverage exists.
- Added primary-term resolver contract tests, made Yoast/Rank Math read-only
  primary-term authorities, retained FlexLine canonical primary-term fallback
  caching for breadcrumbs/permalinks, and extracted the WP-CLI command class.
- Refreshed Browserslist data and silenced known Sass `@import` deprecation
  noise in the Laravel Mix build until the broader SCSS module migration is
  scheduled.

## 2.3.3 — 2026-12-19

- Upgrade postcss-loader to 8.2.2 and cssnano to 10.1.1. Keep webpack at 5.113.0 and preserve the existing CSS and JavaScript asset paths.
- Disable cssnano rule merging to preserve the cascade across independently compiled stylesheets. The production build checks selector and declaration order against the freshly built full stylesheet.

## 2.3.2 — 2026-12-19

- Upgrade the bundled SVG upload sanitizer from 0.22.0 to 1.1.1. Existing Media Library files remain as stored.
- Validate previous, next, and pause icon URLs for horizontal scrollers. Relative and HTTP(S) media URLs are supported. Invalid values use the built-in icon.
- Replace Laravel Mix with direct webpack builds. Use the React runtime supplied by WordPress to render editor extensions. Development and production bundles were tested with React 18 and 19.
- Upgrade WordPress Scripts to 38.0.1 and copy-webpack-plugin to 14.0.0 with webpack pinned at 5.113.0. Local builds and CI resolve Node LTS through `.nvmrc`.
- Update React and React DOM together to 19.3.1, move JavaScript tests from Jest to Vitest, and run PHPUnit 11 on PHP 8.2. Dependency PRs receive the full runtime package checks, and Dependabot checks npm and Composer every weekday.
- Update the WordPress Scripts Markdown CLI to clear the four affected development dependency ranges for smol-toml, js-yaml and minimatch.

## 2.2.9

- Restore the Plain Text button underline on hover and keyboard focus while
  preserving its arrow.
- Move Plain Text button padding defaults into theme.json so child themes,
  Site Editor styles, and individual button spacing can override them.

## 2.2.8

- Keep poster galleries ready for the first click when WP Rocket delays scripts.
- Preserve the scroll position when the legacy lightbox opens and closes, and
  wait for it to close before refreshing its gallery links.
- Keep WordPress lightbox scroll resets immediate while the overlay is open or
  closing.

## 2.2.7

- Add the missing poster-gallery class to the Text and Poster Gallery pattern.
  It now displays one poster and opens the full gallery in the lightbox.

## 2.2.6

- Fix malformed Gallery block markup in the Poster Gallery Card pattern so
  Section Gallery and other patterns that include it render their cards correctly.

## 2.2.5

- Split the frontend stylesheet so native block templates can request slider and
  horizontal-scroll CSS only where those components render.
- Enable the split by default in Local and development. Hosted environments can
  opt in and retain the full stylesheet as a fallback.

## 2.2.4

- Preload the first eligible Image or Cover in the main content with FlexLine's
  Enable Lazy Load setting turned off.
- Prevent WP Rocket and Image Prioritizer from adding another hint for the same
  selected image.

## 2.2.3

- Preload the opening eager Cover image with its rendered responsive sources.
  Keep one matching hero preload when WP Rocket generates the same hint.

## April 2026

### WordPress 7.0 Readiness

- Editor iframe compatibility updates landed across FlexLine theme assets and first-party blocks.
- Deprecated editor APIs and media selector usage were migrated to current WordPress APIs.
- Theme admin tabs/settings scripts were moved out of inline handlers to CSP-safe enqueued JS with improved tab semantics.

### Known External Warnings

- `gravityforms/form` still reports `apiVersion: 2` in the editor console until the vendor ships an update.
- Userway may emit `plugin-button-notice` click-handler console noise due to plugin-side admin notice timing.
- `/testing/wp-json/wp/...` 404s can appear from `@wordpress/api-fetch` test fixture requests when development tooling exposes `node_modules`; this is not a production runtime issue.

## Summer 2025

### New Features

- Optional Sticky Header with Smart Scroll Behavior  
  A new header mode using Headroom.js logic allows the header to hide on scroll down and reappear on scroll up. This can be toggled on or off depending on layout and user preference.

- Full-Featured Horizontal Slider  
  The previous horizontal scroller has been upgraded to a mixed-content slider supporting:
  - Dynamic content types
  - Optional navigation controls
  - Looping, pause/play, and responsive touch/swipe handling

- Template-Driven Starter Patterns  
  Starter patterns are now dynamically aligned to the Post Template selector, enabling more flexible content bootstrapping.

- Notification Bar-Ready Header Templates  
  Introduced new header layouts with built-in support for optional notification bars.

- Theme Documentation in Admin  
  The Theme Settings panel now includes comprehensive inline documentation:
  - Tables outlining block features, block styles, and utility classes
  - Copy-paste ready code snippets for embedding demo/documentation patterns in pages

- Demo/Documentation Patterns with Embedded Videos  
  A new set of 10 long-form demo patterns are available. These patterns act as immersive documentation, showcasing every block, template, and starter pattern available in the theme. Each includes embedded videos demonstrating usage and customization workflows.

- Button `nowrap` Handling  
  Buttons can now preserve layout integrity with `white-space: nowrap`, avoiding unintended text wrapping in tight spaces.

---

### Improvements

- Admin Performance Tuning  
  Cleaned up custom React-based controls in the block editor for faster loading and less overhead.

- Improved Pattern Categorization  
  Better organization of patterns in the inserter for quicker discovery and insertion.

---

### Bug Fixes

- Double Style Class Injection  
  Fixed an issue where certain blocks were getting style classes applied more than once.

- Pattern Detail Cleanup  
  Dozens of small adjustments to spacing, grouping, and alignment across patterns for better consistency.

- Looped Scroller Pixel Leak  
  Corrected floating point alignment issues in infinite scroll scenarios.

- Scroller Back Button / Pause/Play Fixes  
  Repaired slider controls to behave predictably across all devices and interaction modes.

---

### Maintenance

- WordPress 6.8 Compatibility Testing  
  Verified compatibility with the latest WordPress core release.

- Dependabot Dev Dependency Updates  
  All development-time dependencies updated to their latest compatible versions.
