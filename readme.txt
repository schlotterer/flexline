=== FlexLine ===
Contributors: joelschlotterer
Requires at least: 6.5
Tested up to: 7.2
Requires PHP: 8.2
Stable tag: 2.3.3
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

== Description ==

With its clean, minimal design and powerful feature set, FlexLine enables agencies to build stylish and sophisticated WordPress websites. FlexLine is a masterpiece of design and functionality. It features a range of valuable patterns, including hero and portfolio sections, prominent call-to-action buttons, and customer testimonials. Whether you’re building a website for your business, personal brand, or creative project, FlexLine is perfect for anyone looking to launch quickly and efficiently.


== Installation Notes ==

FlexLine includes its utility features, shortcodes, and primary-term integrations directly in the theme. Authentication and host-level security policy should be managed by the hosting/security stack rather than theme settings.

== Plugin Integrations ==

FlexLine includes opinionated styling for a few popular plugins so their front-end output matches the theme out of the box.

* Gravity Forms – form fields, buttons, and validation notices inherit FlexLine typography, spacing, and color treatments.
* Events Manager – event lists, single templates, and the bundled starter settings blend with the theme’s layout system.
* Query Loop Filters – filter bars and controls from Human Made’s Query Loop Filters plugin adopt FlexLine’s navigation spacing and button styling.
* Yoast SEO / Rank Math SEO – optional. FlexLine mirrors canonical primary-term choices to and from either plugin when installed.

== Primary Terms and Breadcrumbs ==

FlexLine stores canonical primary terms in post meta (`w4sl_primary_{taxonomy}`) and uses that value across related-post and breadcrumb features.

On WordPress 7.0+ the theme patterns use the core Breadcrumbs block. FlexLine hooks `block_core_breadcrumbs_post_type_settings` so taxonomy breadcrumbs prefer the canonical primary term whenever available.

If Yoast SEO or Rank Math is active, FlexLine syncs values bi-directionally, so edits from plugin screens and FlexLine controls stay aligned.

== WordPress 6.9 Accordion Block ==

WordPress 6.9 introduces the core Accordion, Accordion Item, Accordion Heading, and Accordion Panel blocks. FlexLine extends each of them with the theme’s visibility toggles plus style variations such as Card, Card w/ Padding, Outline, Glass, and Glass Card so editors can keep a consistent look without relying on any third-party accordion plugin.

== Bundled Assets and Licenses ==

* Google Fonts (Cabin, Calistoga, Crimson Text, Jost, Lato, Quattrocento, Quicksand, REM, Raleway, Source Sans 3, Sulphur Point, Varela) - SIL Open Font License 1.1 (see assets/fonts/*/OFL.txt)
* headroom.js - MIT License (assets/js/headroom.LICENSE.txt)
* tablesort.js - MIT License (assets/js/tablesort.LICENSE.txt)
* baguetteBox.js - MIT License (assets/baguetteBox/LICENSE)
* Events Manager settings - GPLv2 or later (assets/events-manager/events-manager.zip)
* Material Design icons - Apache License 2.0 (assets/built/images/LICENSE)

== Changelog ==

= 2.3.3 =

- Update the CSS build tools and preserve rule order across the full and split stylesheets so components keep their existing appearance.

= 2.3.2 =

- Bundle SVG sanitizer 1.1.1 for new SVG uploads.
- Validate custom horizontal scroller icon URLs and use the built-in icon when validation fails.
- Render editor extensions with the React runtime supplied by WordPress.
- Refresh build and test dependencies and address four alerts in the Markdown lint tools.

= 2.1.0 - 2025-09-20 =

Added
- New typography presets: Inter, Lora, ABeeZee, Abril Fatface, Arvo, Montserrat.
- New Hero Slider pattern and slider/horizontal scroll scripts.
- Events taxonomy templates and list view.
- Utilities/admin options pages and docs callouts.

Changed
- Standardized font stacks with robust fallbacks across theme.json and global styles.
- Migrated many font-face sources to WOFF2; adopted variable fonts where available.
- Preload tweaks and build cleanup; unified system/monospace stacks.

Deprecated/Removed
- Deprecated box shadow style variations; prefer utility classes and theme.json shadows.
- Removed legacy remove-default-blocks; consolidated security to hooks.

Fixed
- Multiple CLS/content shift improvements across blocks and template editor.
- Slider behavior (incl. Safari), image fallback, login logo, minor hook issues.

= 1.0.6 - 2023-10-16 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v1.0.6)

= 1.0.5 - 2023-07-28 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v1.0.5)

= 1.0.4 - 2023-06-16 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v1.0.4)

= 1.0.3 - 2023-05-19 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v1.0.3)

= 1.0.2 - 2023-05-01 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v1.0.2)

= 1.0.1 - 2023-04-25 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v1.0.1)

= 1.0.0 - 2023-03-31 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v1.0.0)

= 0.9.10 - 2022-12-09 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.10)

= 0.9.9 - 2022-10-25 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.9)

= 0.9.8 - 2022-07-08 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.8)

= 0.9.7 - 2022-05-31 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.7)

= 0.9.6 - 2022-05-13 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.6)

= 0.9.5 - 2022-04-25 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.5)

= 0.9.4 - 2022-04-18 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.4)

= 0.9.3 - 2022-04-11 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.3)

= 0.9.2 - 2022-04-04 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.2)

= 0.9.1 - 2022-03-21 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.1)

= 0.9.0 - 2022-03-14 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.9.0)

= 0.8.9 - 2022-03-07 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.8.9)

= 0.8.8 - 2022-02-28 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.8.8)

= 0.8.7 - 2022-02-21 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.8.7)

= 0.8.6 - 2022-02-14 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.8.6)

= 0.8.5 - 2022-02-07 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/v0.8.5)

= 0.8.4 - 2022-01-31 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/2022.01.31)

= 0.8.3 - 2022-01-24 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/2022.01.24)

= 0.8.2 - 2022-01-17 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/2022.01.17)

= 0.8.1 - 2022-01-10 =

[Release Notes](https://github.com/wpengine/flexline/releases/tag/2022.01.10)

= 0.8.0 - 2022-01-03 =

Initial public release.

== Copyright ==

FlexLine WordPress Theme, (C) 2022-2023 WP Engine.
FlexLine is distributed under the terms of the GNU GPL.

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 2 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.
