# flexline release implementation plan

## FlexLine 2.3.3 stylesheet build update — 2026-12-19

This patch packages the PostCSS loader and cssnano updates from #634. The
combined mylifesite2026 smoke test covered desktop and mobile section overlap,
slider navigation and the authenticated editor inspector against the 2.3.2
baseline. Webpack remains at 5.113.0. There is no database migration or
required companion plugin update.

On release preparation commit `13194b1f`, `nvm use` selected Node 26.15.1.
With PHP 8.2 and Composer 2.10.3, `package_release.py build --execute` passed
the lint and contract checks, 49 PHP tests, 67 JavaScript tests, and the
1,336-declaration comparison on the production stylesheets. All 48 release
tooling tests passed. The package verifier and `shasum -a 256 -c SHA256SUMS`
passed for the candidate and the retained published v2.3.2 package. The local
candidate ZIP SHA-256 is `85c73078b95135e0071ae21c9c7d63158571b343e0e5e358ac77ba4c9666353b`.

A clean theme-directory installation of published v2.3.2, upgrade to v2.3.3,
and rollback to v2.3.2 each matched all 347 files in its receipt. Site data
outside the theme directory was preserved. For rollback, replace the theme
directory with the published v2.3.2 ZIP. Before a broader rollout, capture a
per-site recovery point and check the active child theme, editor and Canary Health.

## FlexLine 2.3.2 security and dependency release

The final candidate includes the React and PHPUnit compatibility changes in
#626–#628 and the four development dependency fixes in #631. The release keeps
webpack at 5.113.0, WordPress Scripts at 38.0.1 and PHP support at 8.2+.
The editor creates JSX elements through WordPress. Local homepage, slider,
section overlap and block inspector checks passed on mylifesite2026.

The [four-fix CI package](https://github.com/schlotterer/flexline/actions/runs/50515834137)
passed the package verifier and SHA256SUMS. A clean directory replacement
from published v2.3.1 to the CI candidate and back matched all 345, 347 and
345 installed files against their receipts. Data outside the theme directory
was preserved. The prior release ZIP is retained for recovery. Upgrading
requires no database migration. Hosted site health, visual checks and
per-site recovery points remain rollout steps.

## FlexLine 2.3.2 preparation — 2026-12-19

Patch candidate based on `1f0adc15` (PRs #608 and #613). The runtime changes
upgrade the bundled SVG upload sanitizer to 1.1.1 and validate horizontal
scroller icon URLs. The webpack build uses WordPress's external editor runtime.
Node LTS, npm, and Vitest are needed on the build machine. Sites install the
runtime ZIP, including its production Composer dependencies. The theme header
continues to require WordPress 6.5+ and PHP 8.2+. No database migration or
companion plugin upgrade is required for this patch.

The [integration package checks](https://github.com/schlotterer/flexline/actions/runs/50507959859)
and [CodeQL checks](https://github.com/schlotterer/flexline/actions/runs/50507958104)
passed before the merge. On mylifesite2026, the homepage slider advanced,
the section overlap matched the baseline, and the homepage block editor loaded.
The JavaScript suite covers the same 67 cases under Vitest. After the merge,
GitHub listed seven development-only npm alerts: 289, 303, 319, 323, 326, 327,
and 328. See the [live alert list](https://github.com/schlotterer/flexline/security/dependabot).

The retained v2.3.1 recovery ZIP and receipt passed `shasum -a 256 -c SHA256SUMS`
and the repository package verifier. Its ZIP SHA-256 matches the published
asset: `bd893241f66c38da0bcb6e87dbae893434801129b82bb92cff82914288f9a40a`.
On preparation commit `9a37c465`, all 48 release-tool tests passed. The
production build on Node 26.15.1 passed the package verifier and checksum checks.
In a temporary installation, the published 2.3.1 ZIP, the 2.3.2 candidate, and
the restored 2.3.1 ZIP matched every file in their respective receipts (345,
348, and 345 files). The candidate bundled only the SVG sanitizer as a Composer
dependency. Site data outside the temporary theme directory stayed intact.

To roll back, replace the theme directory with the verified v2.3.1 package and
preserve site data. This restores the older SVG sanitizer and scroller handling.
Per-site recovery points and hosted Canary Health, editor, and visual checks
remain rollout gates. Tag and verify the published artifacts after merge to main.

## FlexLine 2.3.1 editor fragment loader

The block editor canvas receives the component loader and its asset catalog.
The observer attaches to the document so startup can precede body creation.
On mylifesite2026.test the Directory Locations Archive editor rendered twelve
community cards. The WordPress iframe asset collection probe passed.
Node 24.19.0 build, JS/SCSS lint, PHPUnit (49 tests, 182 assertions), JS tests
(66 tests), primary terms, directory preview, component styles, CSS equivalence,
and the release tooling checks passed. No dependency or database migration is
required. The prior v2.3.0 ZIP and receipt passed SHA256SUMS verification.
Rollback reinstalls that ZIP while retaining current site data. Hosted site
canary and installation checks are separate from package publication.

## Scope and starting point

Repository: `schlotterer/flexline`. Implementation branch:
`codex/tagged-package-releases`, isolated under `mylifesite2026/release-worktrees`.
Starting commit: `6ae660c3e1c499a77e842803d7ced9be7d91e772`. This is a local source checkpoint,
not an accepted release. Existing feature work must merge/rebase into main before
release tags are created. Feature branches may be named for intended versions;
only **vMAJOR.MINOR.PATCH tags on commits reachable from main** publish candidates.

Feature branch release-2.2.2 is WIP. Owner intends final v2.2.2 after merge to main. Align package/composer versions to header only in this isolated branch. Compile with npm run build, never npm run production (auto-fixes source). Retain REM fonts referenced by theme.json and SVG sanitizer runtime dependency. Existing child-theme rendering remains in Canary scope; child-theme workflows do not change.

## Implementation sequence and progress

- [x] Inspect existing build, dependency locks, runtime paths and tests.
- [x] Define `release-package.json` runtime allowlist, checks and recovery metadata.
- [x] Add pinned shared packaging action and repository release workflow.
- [x] Run available local checks and inspect a clean runtime ZIP.
- [x] Validate GitHub workflow syntax and release refusal cases.
- [x] Record test commands/results and any unresolved blockers below.
- [ ] Review/merge shared CI first, then this repository's implementation PR.
- [ ] Run GitHub CI at the merged main commit (no publication for main pushes).
- [ ] Owner creates version tag; verify candidate ZIP/checksums/metadata assets.
- [ ] Separately authorized upgrade/recovery and Canary Health/visual acceptance.

## Files and build contract

`release-package.json` is the authoritative package-specific allowlist and exact
check command list. PHP/runtime source remains in the ZIP; source-only JS/SCSS,
tests, CI, docs and development dependencies do not. Each ZIP has one `flexline/`
root, preserving installed identity. Required block assets and explicit required
files fail closed when missing. Runtime third-party source under vendor is needed.
Do not remove tracked build files while DFG branch consumers depend on them.

Run preview packaging through the pinned `web4sl-ci` action or locally:

```sh
python3 /path/to/web4sl-ci/scripts/package_release.py build --execute --root "$PWD" --output /new/private/output
python3 /path/to/web4sl-ci/scripts/package_release.py verify --output /new/private/output
```

The output directory must not exist. Without `--tag`, output is a non-publishable
preview. CI release builds resolve the tag, require exact version/commit and main
ancestry, run checks/build once, then generate ZIP, SHA256SUMS and release.json.
Publishing occurs in a separate write-scoped job, downloads/verifies the built
assets and refuses existing releases instead of overwriting. No site secrets,
DFG calls, branch deployments or WordPress writes belong to this workflow.

## Compatibility and recovery rule

Preserve backward compatibility for stored schema/data/options and public APIs
where practical. Prefer additive migrations so the previous supported package can
run against updated data. Otherwise document/test the additional recovery route,
including irreversible changes and data-loss limits. Code rollback does not undo
data changes. Never automatically restore an older database over newer content.
Declare supported dependency versions and upgrade/recovery ordering. Retain exact
current/prior approved ZIPs and each installation's actual recovery package.

## Verification record and next handoff

Local build/package verification is complete; see RELEASE_VERIFICATION.json.
Compilation/lint alone does not prove live
upgrade/recovery or Canary acceptance. No publication, live site deployment,
credential setup or DFG reconfiguration is authorized by this document.

Shared action pin: `e8f8566927ab16213c425dfee4a4809a6be4f0c0`. This commit is local until the shared
repository is pushed/reviewed; publish it before callers can run on GitHub.

### Completed local verification

- Complete `package_release.py build --execute` returned zero.
- Package checks: 48 PHPUnit tests / 180 assertions, primary-terms contract, JS/CSS lint and production build.
- ZIP validated: 437 runtime files; SHA256 `27bed56fd980bf1fb1f7e46475d4ea0e50c8b0040face211eed5d3751ef9d575`.
- Installed/activated the ZIP in a fresh WordPress 6.8 synthetic fixture with
  outbound HTTP blocked; all six packages loaded together on a subsequent boot.
- Fixture MySQL containers were removed and absence confirmed.
- New workflow passed actionlint 1.7.7; shared tool has 21 passing refusal and
  mocked-publication tests. Shellcheck/pyflakes were not installed for actionlint.
- Node 22.19.0 and PHP 8.2.29 were used locally. CI's declared PHP lane still
  needs its own GitHub run. No active Local installation or child theme changed.

Exact source/artifact/environment evidence is in `RELEASE_VERIFICATION.json`.
Local ZIPs/checksums/metadata are in ignored `.release-output/`; these are previews,
not published releases. The full real-package builds used shared tooling a6367e1;
the final pin adds only build-receipt/publication guards, covered by 21 tool tests.
The preview bytes remain verified; final tagged GitHub builds will rebuild from
the merged source and use the final pin.

### Remaining acceptance and handoff

1. Review/push the shared CI branch/commit, confirm private Actions access, then
   review this repository branch. No remote branch or release was created here.
2. Merge/rebase the feature work into main before creating a release tag. The
   local implementation branch is a preparation branch, not the final release.
3. Execute GitHub CI and verify its runner/dependency/permission behavior. Mocked
   publisher tests do not prove actual GitHub release upload or immutability.
4. Test the actual previous-version upgrade and recovery with synthetic stored
   data, declared dependency bounds and the exact deployment adapter. Fresh ZIP
   activation does not establish downgrade safety or production compatibility.
5. Separately authorize the exact Canary package/target, then run existing Health
   and visual checks before broader rollout. No automatic deployment is wired.

The 2.2.2 header was already present. Only isolated package/composer metadata and
lock metadata were aligned to the owner's intended v2.2.2; no tag was created,
and the active release-2.2.2 work-in-progress checkout was not changed.

### Additional local review and recovery verification

- [x] Review runtime manifests and preserve existing branch consumers.
- [x] Reject moved/ambiguous remote tags before draft creation and publication;
  resolve lightweight and annotated tag objects in the exact tags namespace.
  Shared tooling now has **26 passing tests**, with no real GitHub mutations.
- [x] Exercise historical snapshot → candidate → historical snapshot on disposable
  WordPress 6.8 single-site and multisite, observing main and child data.
- [x] Preserve synthetic content created both before and after upgrade, plus
  package-specific native settings (Health token, Site Ops off-consent/key hash,
  floor-plan setting, Location Sync setting, theme mods, or GA4 settings).
- [x] Remove/confirm absence of the synthetic database container.

Historical baseline: `f06da6597f65d5b43224e5d7f5ffeff5710e31f5` (header 2.2.0).
Source: Reconstructed from locally available Git-tracked runtime files; not a retained or production-verified release artifact. No rebuild or old metadata rewrite.
Readiness: **partial-filesystem-proof**. Reconstructed Git runtime snapshot, not retained production bytes; seeded settings/content coverage only. Exact installed recovery artifact and full functional/Canary acceptance remain unverified. Historical tag 2.2.1 declares header 2.2.0. Mac case-insensitive extraction collapses two identical Montserrat font aliases; Linux static extraction verifies all 407 files, but full Linux WordPress downgrade remains untested.

Five plugin cases reproduced the exact baseline and candidate file manifests.
FlexLine's historical font-case alias limitation is documented separately;
settings/content preservation must not be confused with complete file proof.
For Campaign Manager, the database value stays encrypted through recovery, but
the legacy bridge cannot interpret it. Reinstalling the candidate restores secret
interpretation in both topologies; that forward recovery does not make legacy
downgrade compatible. No credential algorithm or stored production data changed.

See `RECOVERY_VERIFICATION.json` for case-level evidence. Local reconstructed
recovery ZIP/provenance is retained in ignored `.recovery-output/`, alongside
previous `.release-output/` preview bytes (not overwritten). The previews' old
release metadata predates these new readiness annotations; future tagged builds
will include the current `release-package.json` compatibility limits.

**Next action:** review/push shared tooling first, then callers and GitHub CI.
Before deployment acceptance, obtain exact retained/installed baseline artifacts
and validate broader functionality/activation/dependency scopes and Canary pages.
Campaign Manager additionally needs a compatible legacy recovery package or
owner-selected recovery policy; do not invent an unsafe reverse secret migration.

### Morning review decision ready

Implementation checkpoint is ready for Joel's review. See [HISTORICAL_RELEASE_CLARIFICATION.md](HISTORICAL_RELEASE_CLARIFICATION.md)
for exact source evidence, practical options and the approvals/decisions needed.
This note changes no storage/runtime/deployment behavior.

## 16 October — Node 24 build verification

Build runtime pinned to Node 24.19.0 in workflows and `.nvmrc`; relevant JavaScript
actions now pin verified Node-24 releases. Composer is pinned to 2.10.3 and the
runner label to Ubuntu 24.04. Existing package/PHP requirements, release controls,
shared action pin, runtime allowlists and installed package versions are preserved.
A full isolated build and ZIP checksum/file verification passed using Node
24.19.0, Composer 2.10.3 and local PHP 8.2.29. No active Local checkout was used for compilation or dependency installation.

See `NODE24_BUILD_VERIFICATION.json` for snapshot identity, action pins, artifacts
and results. These are local proofs; Ubuntu/GitHub execution of the updated
workflows remains unverified. No source/runtime dependency upgrades, version tags,
GitHub publication, live deployment or changes to existing recovery gates occurred.

GitHub currently has only the old shared CI `main`; Web4SL's tagged packaging run
38902050611 failed during job setup because shared action commit
`e8f8566927ab16213c425dfee4a4809a6be4f0c0` is unavailable remotely. Push/review
the prepared shared implementation first, then callers. Preserve existing tags;
version changes and a new candidate tag remain owner-led release steps.

## 16 October — tagged production branch wiring

Owner confirmed the intended DFG path: tag → one verified ZIP → published release
→ production branch, not ZIP publication alone. All three shared-action steps pin
`1f74bb9a8bedeebf8744c394c37edb66b3c7ae17` on shared branch `codex/tagged-production-branch`.
Push/review shared code first and preserve that commit when merging, then callers.

The tag-only production job depends on successful release publication, downloads
the same artifact and has a separate contents-write token and per-repository
concurrency group. Preview/main builds cannot update production. Git uses normal
fast-forward pushes and preserves prior runtime trees; stale releases, same-version
byte changes, unmanaged baselines and races are refused. No runtime/schema/data,
site branch, webhook or credential was changed. Existing recovery gates remain.

All six real runtime trees and branch archives were verified against their ZIP
file hashes; actual DFG 1.0.13 installed each twice on disposable WordPress 6.8
multisite, retaining seeded option/post data and removing obsolete files. The
shared suite passed 43 tests. API guards were mocked; actual private GitHub token
push, branch protections and webhook delivery still need remote/staging acceptance.
Activation/migrations and real-site Health/visual/recovery checks remain separate.
See PRODUCTION_BRANCH_VERIFICATION.json and the shared verification receipt.

## 26 October — scoped WordPress 7.2-beta1 acceptance

Work was performed in the loaded `mylifesite2026/app/public` checkouts, on local
`wp-7.2-beta-fixes` branches. No additional checkout/worktree was created. Old
remediation worktrees remain untouched. No push, tag, remote workflow, publication,
version bump or deployment was performed.

Local Core: 7.2-beta1. Build runtime: Node 24.19.0 / CLI PHP 8.2.29; Local web
runtime: PHP 8.2.27. The local main-site pattern and alpha draft page exercised
native spacing, borders and text shadow alongside legacy controls. Draft fixtures
are labeled `WP 7.2 beta acceptance draft 2026-10-26`: main-site wp_block 121765,
alpha page 5281, and the initial unsupported-context system wp_block 1382. Location
Sync intentionally registers blocks on the main site only; the system fixture's
unsupported blocks are not a beta regression. Existing published content and
options were not rewritten. MyLifeSite Location Sync remained network-active.

Local runtime packages are preview artifacts under workspace
`diagnostics/wp72-beta-20261026/packages/`; the established
`web4sl-ci/scripts/package_release.py build` and `verify` paths are used, without
`--execute` or a tag. They are not publishable releases (`checks_passed: false`),
and checksums/file validation must not be represented as full CI acceptance.
Local shared packaging/refusal suite: 43 tests passed. Map, media and composite
floor-plan runtime build files remain unchanged; outer controls are deferred.

No schema/data migration or automatic resave is introduced. Code rollback means
reinstalling the exact retained pre-update package; never restore an older DB over
new content. New native text-shadow settings require supporting Core. Full stable
Core/minimum-version regression, retained installed-artifact recovery, beta/RC
retesting and production Canary acceptance remain release gates. Browser warnings
about existing iframe styles and third-party deprecations were observed, so this
is scoped acceptance, not a claim of a warning-free editor or complete WP 7.2
platform certification.

FlexLine: configured mobile/tablet maxima 781.98px/991.98px to match SCSS. Native
text shadows (including explicit none/presets) override the zero-specificity legacy
fallback; inline child shadows remain. Existing visibility option/default and
legacy classes stay intact. Declared the existing four directory layout attributes
server-side for the four Location blocks already extended by FlexLine: Core's SSR
sanitizer restores client defaults, which otherwise fail REST schema validation.
This adds no new controls or saved-data migration. Other block schemas are untouched.

Checks: production build, JS/SCSS lint, PHPUnit 48 tests/180 assertions,
`php tests/primary-terms-resolver-contract.php` (9 cases),
`php tests/directory-preview-schema-contract.php`, and
`WP_CORE_DIR=/absolute/path/to/app/public php tests/viewport-core-contract.php`
passed. The viewport contract uses installed Core, without a DB. Browser checks
at 390/781/782/900/991/992/1325px confirmed 7/11/23px native responsive padding and
existing visibility classes. Mobile/tablet editor canvases reflected 781/991px.
Fractional legacy boundary gaps are documented in the remediation plan.

The existing package workflow now also covers release-2.2.2 pushes/PRs. YAML and
branch/tag-only publication guard checks passed; actual GitHub execution is still
unverified. Tags must be reachable from main. Publishing a tag can subsequently
update the production branch and trigger DFG consumers; that action remains
separately authorized. Shared action pin and runtime package identity are retained.

## 26 October — canonical Montserrat package path

Joel reported that staging2 Fleet verification rejects the two Git-tracked font
paths differing only by capitalization. Removed the lowercase tracked duplicate
from release-2.2.2, retaining `assets/fonts/Montserrat/Montserrat-VariableFont_wght.woff2`.
Both original Git entries have blob f690491158b57f323c5ddc4204edcf986ea18707;
the retained font SHA256 remains
`3fb1102ae9faef4750889284dff01cc4d1933873dbe98582ab5d28062a3bff91`.
The Mac working file was normalized to the canonical spelling, with the index
change limited to deletion of the lowercase alias. Added the exact canonical
path to release-package.json required files so packaging refuses a missing or
incorrectly cased canonical font. Current runtime source references already use
that spelling; no references, font bytes, versions or database content changed.

Checks passed: Git index and local preview ZIP have no case-fold path collisions;
ZIP contains the uppercase path only with the original SHA256; source search
found no lowercase font reference in runtime code. Established shared
`package_release.py build` and `verify` succeeded using cached locked Composer
runtime dependencies with network disabled. Preflight evidence is in workspace
`diagnostics/wp72-beta-20261026/packages/font-case-preflight/`; committed preview
is retained separately under `font-case-final/`. These previews retain
`checks_passed: false`; no full CI rerun or Fleet integration pass is claimed.

Historical tags/archives and prior recovery evidence are unchanged. Restoring a
historical ZIP can reintroduce the collision and be rejected by Fleet; select and
verify an exact supported recovery artifact before rollout. Before removing the
alias on a case-sensitive hosted site, separately approve the concrete correction
and check saved/custom references plus font loading there. Joel reports the
approved staging2 diagnostic is installed and MCP/Health verified; that is not
approval to modify its theme. No push, tag, publication or hosted change occurred.


## 27 October — public FlexLine uses a repository-local release action

The hosted release-2.2.2 preview failed before build setup because public FlexLine
cannot resolve the private shared action. The shared commit is already published;
private-plugin callers continue to use it. FlexLine now uses
`.github/actions/runtime-package`, copied byte-for-byte from reviewed upstream
`1f74bb9a8bedeebf8744c394c37edb66b3c7ae17`. The copy contains only the composite
action, packaging/production scripts and their refusal tests. `UPSTREAM.json`
records exact hashes; its README describes the review/parity update procedure.
No upstream internal docs, history or old branch publisher were copied.

All three release jobs use the local action. Publish and production first check
out `${{ github.sha }}` with credentials persistence disabled, then download the
same-run artifact. They retain tag-push-only conditions and scoped write tokens;
build/PR/branch/manual previews remain read-only. Existing manifest, exact-byte
verification, tag/version/main ancestry, publication refusal and production
history/race/recovery guards are unchanged. The explicit runtime allowlist and
`.github` exclusion keep this tooling out of the installable theme ZIP.

Local verification on clean starting HEAD 8fc6441f57ad178705af795ea753fafc57fcc2cc:

- All five upstream files exactly match the reviewed Git commit and recorded hashes.
- 48 release-tool tests passed: 43 upstream tests plus five local action/workflow
  tests, including actual composite Bash execution and write-job checkout guards.
  Production tests use disposable local bare Git remotes; GitHub APIs are mocked.
- Ruby/Psych parsed both workflow/action YAML files; `git diff --check` passed.
  `actionlint` was unavailable locally; hosted runner semantics remain to verify.
- Node 24.19.0 JS/SCSS lint passed. PHPUnit: 48 tests / 180 assertions. Primary-term
  contract: 9 cases; directory-schema and installed-Core viewport contracts passed.
- Production compilation passed in a disposable source snapshot with existing
  Node dependencies; the active theme's compiled assets were not overwritten.
  The snapshot block-extensions bundle differs in webpack module numbering/order;
  AST-based comparison confirmed the same module bodies and bootstrap after ID
  normalization. This is not a claim of reproducing committed build bytes.
- Composer 2.10.3 with cached locked runtime dependencies and networking disabled
  built/verified separate local-action and unchanged-upstream previews. Both ZIPs
  and metadata are identical: 333 runtime files, ZIP SHA256
  `f95ebc6d4ca74cffe9dbcfaa987d4cd9c3e978ad1a64d913fb535ffb1f328df0`.
  No case-fold collisions or local tooling; canonical Montserrat and SVG sanitizer
  runtime dependencies remain. These previews use current committed runtime
  assets, `checks_passed: false` and no tag; they cannot be published.

The first package attempt used an unavailable default Composer cache and failed
with networking disabled. Repeating with the existing cached locked dependency
and Composer 2.10.3 succeeded; no dependency/lockfile update was needed.

No push, tag, release, production branch/site update, credential/access setting or
private shared/plugin repository change occurred. No runtime source or tracked
compiled asset was changed. Next: review/commit this local diff, then explicitly
authorize pushing release-2.2.2 for a hosted preview. Verify complete runner
checks and resulting artifact; publication/production must stay skipped. Merge to
main and any version tag/DFG promotion remain separately approved release steps.

## 30 October — release readiness and hosted CI verification

release-2.2.2 is clean at ebf5738b before this checkpoint. The GitHub preview
40508011617 succeeded: local-action tests, lint/PHP contracts, production build
and artifact upload passed; publish and production were skipped as required.
Downloaded the actual runtime-package artifact and verified it with the vendored
package_release.py. Provenance matches ebf5738b1020897f4d488efa2599521c84289111,
checks_passed true, tag null; ZIP SHA256 is
f95ebc6d4ca74cffe9dbcfaa987d4cd9c3e978ad1a64d913fb535ffb1f328df0.
All 26 referenced WOFF2 paths exist, canonical Montserrat is retained, case-fold
collisions are absent, and .github action tooling is excluded from the ZIP.
Downloaded evidence is retained in ignored .release-output/hosted-40508011617/.

The existing JavaScript suite passed locally on Node 24.19.0: two suites, 21 tests.
Added that existing command and the standalone directory-preview-schema contract
to release-package.json checks so hosted release builds enforce them. No runtime
source/assets, dependencies, saved content or Core files changed for this work.
The Core viewport contract still requires a separately installed supporting Core;
this release CI does not establish WordPress 7.2 compatibility.

2.2.2 includes Section Shapes, runtime-package CI, font cleanup, native-first
text-shadow fallback and viewport alignment. The remaining 7.2 platform audit and
KSES upstream issues are separate from this release. Device/UI/recovery gates in
docs/releases/pr-notes-2.2.2.md remain explicit limitations; do not label them passed.
Before the final tag, resolve whether ZIP publication should stay coupled to the
DFG production job or be split like Web4SL 1.2.2. Publication/production has not
been triggered by this readiness checkpoint.

Remote push of the added test gates was refused by automatic approval review,
which cited the owner's earlier no-push instruction. The command was rejected
before execution; no remote mutation occurred. Preserve the local commit and
obtain explicit approval before pushing the release branch or opening its PR.
No workaround, version tag, publication or production update was attempted.

## 30 October — authoring tokens (outside the 2.2.2 release branch)

Owner approved a separate token-authoring enhancement. Created local
`feature/authoring-tokens` from clean release-2.2.2 at 8b091faa in the existing
Local theme checkout. release-2.2.2 and PR #582 are untouched; no new worktree.

Added named copyright options and `{{!flexline_name}}` literal examples while
retaining existing tokens, shortcodes and the administrative theme-docs helper.
Supported title/SEO/excerpt/Text/Block widget contexts resolve before typography.
A capability check delegates to a supporting Web4SL version; standalone FlexLine
and older Web4SL APIs retain the theme's token-only fallback. Literal output is
protected from ancestor rendering and subsequent shortcode passes. Admin Utilities
docs favor tokens with a collapsed legacy reference. No saved page is rewritten.

Integration tests run against official 7.2 Beta 2 with database writes blocked,
using both KSES parsers and Web4SL active/absent. They cover default/parameterized
rendering, context hooks, nested literal examples and malformed options. WPCS
checks the changed runtime PHP. A PHP-rendered static documentation preview was
visually inspected. Evidence is in diagnostics/kses-issue-followup-20261030 in
the parent Local site. Prior committed renderer comparisons demonstrate unchanged
existing output and literal display of new syntax on rollback. No package install
or hosted Canary/recovery acceptance is claimed by these source-level checks.

No version/dependency/asset change, content save, database migration, Core change,
commit, push, PR modification, tag, publication or production promotion. README
records that old packages display new expressions unchanged: review newer usages
before a rollback; never restore an older database automatically. Editor insertion,
actual SEO integration and target-site package/Canary acceptance remain gates.
This enhancement does not resolve Core KSES defects or establish 7.2 certification.

Final local results: 126 Web4SL assertions, 78 FlexLine assertions with Web4SL
active and 79 with it absent, plus 16 comparisons against prior committed PHP.
Changed runtime PHP syntax, FlexLine WPCS and both Git diff whitespace checks pass.
Web4SL's two Health contracts and publication-workflow contract pass. All content
probes used the write-blocked isolated Beta 2 runtime; no existing content was saved.

## 30 October — editor acceptance and local commit preparation

Owner authorized editor testing without resaving existing content, followed by
local commits in both repos, with no push. Created only one new disposable page,
ID 121771, on the main Local site; it remains an unpublished draft for review.
No existing post, page, pattern, template or settings form was opened for saving.
The browser preview reports active Core 7.2-beta3; Core was not updated here.
This UI result is separate from the checksum-verified isolated Beta 2 contracts.

Inserted fixtures via the code editor, switched to the visual editor, edited the
native Button label and URL through its actual controls, saved the new draft,
previewed it and reopened it. Blocks retained their syntax without validation or
recovery notices. Both namespaces, default/site/page values, year ranges, full
phone/contact HTML and the legacy shortcode rendered as expected. Four nested
Code examples stayed literal, including dynamic-field syntax and a shortcode
inside token text. Unsupported options stayed uninterpreted. A read-only check
verified seven saved-fixture properties, including draft status and raw tokens.

Core's Button URL control rejected a bare phone href token. The accepted authoring
form is `/{{web4sl_phone_href}}`; Web4SL now unwraps only that exact complete href
attribute before resolving the token. Ordinary paths/data attributes/text remain
unchanged. Raw HTML's original bare href form remains supported. Documentation
explains the editor form and rollback limit: older Web4SL would retain the extra
slash before the phone URL. No Core or editor-vendor JavaScript was patched.

The updated Beta 2 Web4SL contract passed 131 assertions, including both KSES
parsers and the exact URL wrapper. FlexLine's unchanged runtime contract has 78
assertions with Web4SL and 79 without it; prior-code comparisons have 16 checks.
Evidence in the parent Local site's diagnostics/kses-issue-followup-20261030:
token-editor-visual.png, token-editor-preview.png, token-editor-reopened.txt,
token-editor-roundtrip.json and updated authoring-tokens-integration.log.

This closes editor insertion/save/reopen/preview acceptance for these fixtures.
Installed SEO integration, target-specific Canary and exact prior-ZIP installation
recovery remain separate gates; no broad 7.2 certification is claimed. No existing
content migration, Core change, release version/tag, publication, DFG promotion
or remote push was performed. The CI release branches/PR remain unchanged.

## 30 October — token integration, additive admin docs and 7.2 checkpoint

Owner approved integrating tokens into the release branch and clarified that
shortcode examples should be removed from admin documentation, while all other
documentation changes remain additive. Runtime shortcode registrations and aliases
are retained for existing sites. Converted the Web4SL reference examples to tokens
while retaining phone/address/settings explanations, dynamic-token guidance and
existing anchors. Removed the theme's legacy shortcode reference and made its
retired renderer delegate to the current Utilities renderer. The general theme
documentation gains only a token-reference section/link; its previous content is
unchanged. No existing content was resaved or migrated.

FlexLine token PR #583 merged into release-2.2.2 at ac8971c3. Hosted run 41098036518
passed and its exact runtime artifact was downloaded and independently verified;
publish and DFG production remained skipped. Web4SL main separately advanced
through published 1.2.3; token PR #7's two append-only documentation conflicts
were resolved while retaining both feature/release records. No dirty Local plugin
checkout was reset, stashed or used to absorb unrelated work.

Fresh read-only checks against official Beta 2 cover 23 registered-block probes
(including the two Core-plugin probes), six bundled patterns and 71 selected saved
documents. All block structures/attributes were retained; the same two deliberate
acceptance fixtures have DOM differences, and sanitization remains idempotent.
Core NOSCRIPT still drops following content; encoded shortcode examples still
activate, including the Location Phone Link label. No existing document was saved
by these checks. Evidence: parent diagnostics/wp72-token-integration-20261030.

Readiness remains scoped: viewports, legacy controls, native-shadow precedence
and token editor roundtrips are covered; map/main floor-plan outer controls and
automatic class/content migrations remain deferred. Core KSES regressions, review
of the three existing shortcode-example pages, official newer-beta/RC retesting,
actual SEO integration, Section Shapes device/Safari gates and exact installed-ZIP
Canary/recovery acceptance remain open. This is not full WordPress 7.2 certification.
No Core update, version tag, publication or production promotion is authorized here.

## 30 October — final-ZIP Section Shapes and native recovery acceptance

Tested hosted artifact from runtime commit 9cacf206 (SHA256
eff2ea69605269f9c1589a5cb10772602375383c2f3d1a12661b9d9162def70f)
in an independent Docker canary: official checksum-verified 7.2 Beta 2,
PHP 8.2.35, MySQL 8.0 and Linux case-sensitive files. No Local site was deployed
to or existing content/presets resaved. No extra source checkout was created.

Native install command: `php -d memory_limit=512M /tmp/native-install.php
/tmp/candidate.zip` inside the disposable web container; prior cycles use
`/tmp/prior.zip`. Probe/script receipts in parent diagnostics document exact
file comparisons and posts/postmeta/options before/after each cycle. All 548
prior files and all 333 candidate files matched their archives. New page 25
and an updated option survived prior rollback and final re-upgrade without
a database restore. Only Core's explicit theme-activation widget timestamp
was normalized during data comparison; raw snapshots remain retained.

The original GitHub 2.2.1 release has no runtime asset; its unchanged source ZIP
(header 2.2.0) was used and retains both historical font-case aliases. Native
Linux installation can restore those files. This does not certify Fleet rollback
or provide an actual hosted installation backup. The candidate has only the
canonical uppercase WOFF2. Target delivery/recovery and Canary Health remain
separate from this native installer exercise.

UI checks now cover both/whole-to-top save/reopen with inactive settings retained,
Site Editor and synced pattern save/reopen, warning/fail-open unavailable SVG,
live delete-all persistence, Content Shift zero/edge/mobile reset and expanded
layout rendering. Owner reported desktop Safari, iPhone and iPad complete;
Android remains untested. Chrome tested six viewport widths. Two open responsive
findings prevent marking this acceptance matrix fully passed: proportion sizing
with padding/minimum height and preset-table overflow at 390px. No runtime fix,
commit, push, tag, publication or DFG promotion occurred in this pass.

See [complete acceptance receipt](releases/acceptance-2.2.2-2026-10-30.md).

## 31 October — responsive preset manager implemented and tested

Owned runtime changes are limited to inc/theme-options/theme-page.php and
render-theme-frames.php. Cards through 1024px retain desktop columns, field
labels/roles, hidden/disabled controls and unchanged form/JS/storage contracts.
Tested the two PHP files over the previous candidate in the existing independent
Beta 2/PHP 8.2.35 Docker canary, without installing into the active Local site.

Live mobile UI created two disposable presets, chose and replaced SVGs through
WordPress Media Library, saved/reopened settings and order, and exercised both
reorder directions (including Enter). Confirmed first-save attachments/order in
the database. Removed both test presets through the UI and restored all seven
original synthetic definitions exactly. Posts/postmeta remained unchanged.
No overflow at 11 widths from 320 through 1440px; restored mixed library checked
at six widths including 1024/1025 boundary. Viewport overrides reset afterward.

Commands/results: PHP syntax/scoped PHPCS passed; vendor/bin/phpunit
--configuration phpunit.xml.dist passed 48 tests/180 assertions; Node 24.14.0
wp-scripts test-unit-js --runInBand --watch=false passed 21 tests; stylelint of
changed inline CSS using .stylelintrc.json and git diff --check passed. Existing
dev dependencies only; no build-source autofix or generated-asset modification.

The owner clarified that proportional masks are decorative and not intended for
content-filled sections. Earlier padding/content stress observations are not a
release blocker for that use. No frontend sizing change made; empty decorative
shape acceptance remains separate. Prior native ZIP/Fleet limits are unchanged.

This is a patched working-tree check, not a new final-ZIP receipt. Next package
CI must include the two PHP changes before publication. No commit, push, tag,
publication, DFG promotion or existing Local content resave. Evidence and
[full report](releases/mobile-presets-2.2.2-2026-10-31.md) record the test scope.

## 31 October — committed mobile fix and fresh hosted artifact verified

Owner approved commit/push and fresh CI/ZIP checks, with publication prohibited.
Runtime/admin and acceptance changes committed as d014d07f2c5dcf7a50fdb97d4b11508e87fa15cb
and pushed only to release-2.2.2. Branch run 41212044462 and PR run 41212047921
passed; package jobs succeeded and publish/DFG production jobs were skipped.

Downloaded the branch artifact with gh run download --name runtime-package and
ran the repository package_release.py verify command. Independently checked
metadata commit/build-run/checks_passed, archive checksums and 333-file membership,
case-fold uniqueness, runtime exclusions, all 145 owned PHP files against the
commit and WOFF2 references across theme.json/style variations. ZIP SHA256:
27d958ea8a47eeab3042ebc943517e0fd11b2b73d8f9725677f10a76b1fe306d.
Only inc/theme-options/render-theme-frames.php and theme-page.php differ from the
previous hosted ZIP; every other archive member is byte-identical.

Installed those exact bytes using native Theme_Upgrader in the existing disposable
Beta 2/PHP 8.2.35 canary. All 333 installed file hashes matched release.json.
Captured posts, postmeta and tested options were preserved without database
restore, excluding only Core's expected widget-activation timestamp. The Local
site was not installed into or resaved. No new hosted/Fleet recovery claim.

Evidence: parent diagnostics/flexline-ci-mobile-20261031 contains successful run
receipts, independent artifact verification, before/after data/file snapshots and
native installer receipt. Artifact retained at
.release-output/hosted-mobile-d014d07f/. PR #582 records these results and remains
draft/unmerged; decorative-only acceptance and target-specific recovery/Canary
limits remain distinct from these checks. No tag, publication or DFG promotion.
This receipt-only follow-up changes no runtime payload.

## 31 October — release-note status consolidated

Removed stale pending-layout and pending-fresh-CI statements from the current
PR notes. Consolidated feature scope, completed hosted runs 41212422925 /
41212427782, verified 333-file artifact/hash, exact native installation and
remaining coverage/recovery/publication limits. Marked the mobile browser
receipt as historical and linked it to the current status, preserving evidence.
Updated the GitHub PR description to present the current change and validation
instead of a chronological list of superseded artifacts. Documentation only;
no runtime package content changed. Markdown links and git diff --check verified.
No tag, publication or DFG promotion.

## 31 October — public release draft and low-priority backlog

Owner clarified public scope: Shapes, WordPress 7.2 readiness and ZIP-delivered
version CI updates. Added docs/releases/public-release-2.2.2.md as draft public
GitHub release copy, explaining retained legacy shortcode rendering, token
authoring for new/moved/replaced dynamic content, named options, native Button
phone URLs, literal examples and no automatic saved-content conversion. Marked
the shortcode-related KSES authoring case handled for this release without
claiming an upstream Core fix. NOSCRIPT remains separate.

Publication preflight: expanded Web4SL token support is merged in PR #7, but
GitHub comparison shows that merge is five commits ahead of published v1.2.3.
The public draft explicitly requires the companion Web4SL token update for its
phone options/literal/native Button examples. Confirm that companion release's
availability/version before publishing those instructions. FlexLine-only tokens
work without Web4SL. Keep this Markdown draft for GitHub; if publishing through
WordPress, protect token examples using the supported literal prefix in saved
content. A Code block alone does not prevent token expansion. No public page or
release was created, and no saved content was resaved.

Created and verified Low Priority enhancement issues in owning repositories:
Location Sync #85 (map outer controls), Advanced Floor Plans #4 (main interface
outer controls), FlexLine #584 (safe content/class migration evaluation). Checked
for existing related issues first. These are backlog, not 2.2.2 release blockers.
Retained Group-first, layout/interaction, backward-compatibility and migration
safeguards in the issue bodies. Plugin connector search lacked access; existing
authenticated GitHub CLI access was used for the two private plugin issues.

Checked example names/options against implemented theme and Web4SL token parsers
and admin references; Markdown links and diff whitespace verified. Documentation
only: no plugin/Core/runtime change, release tag, publication or DFG promotion.

## 31 October — required CodeQL configuration enabled

Owner requested CodeQL setup and PR #582 analysis before reassessing the merge
blockers. Enabled GitHub-managed default setup via PATCH code-scanning/default-setup
with JavaScript/TypeScript, standard runners and the default query suite.
Initial main-branch validation run 41219324351 passed; GET confirms configured
state and weekly schedule. Main currently contains JavaScript but no Python;
this configuration does not scan PHP or replace the existing PHP checks.
No custom workflow or token-permission/branch-protection relaxation was added.

This documentation-only push triggers CodeQL for the existing PR after setup;
PR-specific scan results and remaining merge requirements must be checked before
merging. Existing rules require CodeQL plus independent/latest-push approval and
restrict protected-ref updates. No review was fabricated or requirement bypassed.
No merge, release tag, publication, DFG promotion or Local content write occurred.
Setup/scan/check receipts retained in parent diagnostics/flexline-codeql-20261031;
the resulting PR analysis status is recorded in PR #582 after it completes.

## 31 October — modal URL security fixes verified locally

Owner approved fixing the unsafe modal URL protocols and HTML attribute reparse,
with disposable testing only and no publication. Added a shared HTTP(S) URL
boundary for all Image, Button, Group and legacy/dynamic triggers, DOM media
construction, and protocol-safe Group link output. Normal phone/email links,
relative media, provider embeds, generic frames and saved public classes remain.
Rejected Group URLs emit no navigable anchor; rejected modal URLs do not open or
lock scroll. No stored-content transformation or schema/dependency change.

Reproduced both defects through four harmless browser probes on the original
runtime in the existing isolated WordPress 7.2 Beta 2/PHP 8.2.35 canary. Created
one disposable post through the real REST endpoint as an Author without
unfiltered_html, then tested the same saved bytes after replacing only the two
changed runtime files. All 49 desktop/mobile-width browser checks passed,
including script schemes, encoded attribute values, media loading, provider URL
construction, dynamic insertion, keyboard/Escape/focus, and Group output with
JavaScript disabled. Third-party frame responses were stubbed; vendor playback,
fresh Safari/physical-device coverage and Beta 3 runtime are not certified here.

Deleted the disposable post and Author. All pre-existing canary posts and postmeta
matched the pre-test SHA256 exactly. No main Local database request or content
resave was performed by this work. Validation: 59 JavaScript tests; 48 PHPUnit
tests / 180 assertions; nine primary-term contracts; directory schema contract;
full JS/style lint; changed PHP syntax/PHPCS; production build; diff whitespace.
Independent read-only candidate review found no concrete bypass or regression.
Only assets/built/js/modal.js changed among rebuilt runtime assets (SHA256
32b6ec043ff8f1f63fc3386f245d3b45cbd40c446a2cbb28c4a3e301c9b0c1c4).
Source tests are in src/js/test/modal-media.test.js; detailed browser evidence
is retained in the private Codex Security artifact collection for this repository.
That local validation preceded commit/push. No tag, publication or DFG promotion
occurred. Current delivery status is tracked on PR #582.

## 31 October — modal fix delivery and merge preparation authorized

Owner requested merging and preparing 2.2.2. Commit/push the reviewed modal patch
from the existing release-2.2.2 checkout, then verify fresh head-specific package
CI, CodeQL and the actual hosted ZIP before merging. Keep tag/publication and DFG
promotion outside this step. The pre-push GitHub snapshot still requires an
independent latest-push approval; do not fabricate a review or bypass protection.
Public release copy now describes modal URL safety. Web4SL's published v1.2.3
still lacks the expanded token update; its public examples remain explicitly
conditional on that companion update. Main Local content remains untouched.

## 31 October — modal fix hosted ZIP and final shape checks passed

Committed/pushed bf9afce7 on release-2.2.2. Branch package run 41230394591, PR
package run 41230398167 and CodeQL run 41230396196 passed; publication/DFG jobs
were skipped. Downloaded runtime-package and ran package_release.py verify.
Independent inspection verified 333 files, all 145 owned PHP files against the
commit, case uniqueness, exclusions, exact build identity and tested modal bytes.
ZIP SHA256: 148fc23f77abed0453aa31d1a7ab9e82d42a09889431dbc1918287a7bf443db6.
Native Theme_Upgrader installation in the disposable Beta 2/PHP 8.2.35 canary
matched all files and preserved captured posts/postmeta/settings. Reran all 49
modal browser checks against the actual hosted installation successfully.

Closed the separate empty decorative-shape check: wide 1200×300 and tall 320×900
SVGs, empty Group blocks, 11 widths from 320 to 1440px; masks/aspect ratios were
correct with no horizontal overflow. Corrected the test's initial assumed tall
1:4 ratio from the real fixture SVG; no theme sizing change was required.
Deleted only temporary posts/Author; pre-existing content hashes matched. No
main Local content was resaved. Reused the existing isolated canary and no new
repository/worktree. Browser/provider/physical-device limits above still apply.

GitHub merge status remains REVIEW_REQUIRED: independent latest-push approval,
with auto-merge disabled. No protection bypass or fabricated review. The push
also reported existing Dependabot alerts: three npm criticals are development
tools (basic-ftp, shell-quote, websocket-driver), not shipped Node dependencies;
flagged Composer tools are already patched in this branch. No runtime Composer
alert was returned. This scoped check is not a full dependency audit or closure
of the outstanding development-tool alerts. Public Web4SL examples remain
conditional on its unpublished companion token update.

This receipt changes documentation only. Check the current PR head's fresh CI
and verify its artifact is byte-identical before merge. No tag, publication or
DFG promotion; actual target recovery/Canary gates remain deployment-specific.

## 14 November — 2.2.3 responsive opening Cover preload

FlexLine reads the main post's rendered opening Cover before `wp_head` and
uses its `srcset` and `sizes` for the preload. The WP Rocket buffer removes
a matching hero hint while retaining its other hints.

`vendor/bin/phpunit --do-not-cache-result` passed 48 tests with 180 assertions.
`vendor/bin/phpcs --standard=phpcs.xml inc/setup/preload-assets.php` and
`git diff --check` passed. Fresh Chrome requests to Local Charlie returned
HTTP 200 with one high-priority hero request at both tested viewport widths:
768×513 at 412 CSS pixels and 1536×1025 at 1440 CSS pixels. Mobile also passed
with WP Rocket bypassed. The installed WP Rocket 3.19.4 controller generated
a duplicate with a completed record supplied in memory, and the FlexLine
filter removed it while leaving the theme hint.

This patch introduces no data or settings migrations and no dependency
upgrade. Reinstall the retained prior ZIP for code rollback. Testing's
installed recovery package and hosted Health and visual checks remain part
of the owner's Fleet deployment.

## 14 November — 2.2.4 Lazy Load opt-in for responsive preloads

The first eligible Image or Cover in the main content with saved
`enableLazyLoad: false` supplies the responsive preload. The same image keeps
eager loading and is excluded from duplicate hints from WP Rocket and Image
Prioritizer.

The Local WordPress render checks verified unset and enabled settings, hidden
blocks, Cover backgrounds, document order and WP Rocket hint deduplication.
Fresh local Charlie Chrome runs with the cache disabled and after rebuilding
the local page cache each observed one HTTP 200 high-priority hero request.
Mobile picked 768×513, desktop picked 1536×1025, and the mobile bypass run
matched. `vendor/bin/phpunit --do-not-cache-result` passed 48 tests with
180 assertions. Targeted PHPCS, PHP syntax and `git diff --check` passed.

This patch adds no migrations or dependency updates. Retain the published
2.2.3 ZIP for code rollback. The owner will use Fleet for the Testing rollout
and its installation recovery, Canary Health and visual checks.

## FlexLine 2.2.5 conditional component CSS

Package the tested slider and horizontal-scroll CSS split. Keep full app.css
for hosted requests by default, editor styling and frontend fallback. Hosted
Testing can opt in per subsite with `flexline_conditional_component_styles`.
The package requires all split CSS assets, and its checks include
`php tests/component-styles-contract.php`.

Local Chrome verified the reduced base on Charlie Home and About, desktop
Testimonials scrolling, and touch scrolling on Resources. Temporary native
Charlie responses verified slider click and keyboard controls on mobile and
desktop, component coexistence and full fallback. No pages were saved.
`node tests/component-css-equivalence.cjs` verified 1,291 declarations in
the original order. There are no migrations or dependency changes. Opt out
and clear the subsite cache to restore the full bundle, or reinstall the
retained 2.2.4 ZIP. Hosted visual and health checks remain part of the owner's
Fleet rollout.

## FlexLine 2.2.6 Poster Gallery Card markup

The pattern now emits a space between the serialized Gallery attributes and
the closing HTML comment delimiter. On WordPress 7.2 Beta 5 the block parser
skipped the old opener, causing Section Gallery and other nested users of this
card to render an incorrect block tree.

PHP syntax and PHPCS passed for the pattern. Rendering the exact change with
the local WordPress parser produced all six Section Gallery cards with eight
images and a title in each. A temporary Local Charlie page rendered ten cards
across Section Gallery and Gallery next to Title. Desktop and mobile Chrome
showed one poster per card, and the lightbox opened and closed with Escape.
The fixture used an available local image because its cloned placeholder URL
returns 404. All eight component CSS contract cases and 1,291 declaration
equivalence checks passed.

The version update does not change dependencies, options, or stored content.
The retained 2.2.5 ZIP is the code rollback package. Previously inserted
invalid galleries may need to be replaced with corrected patterns. The owner
will deploy through Fleet and verify Testing's installed recovery artifact,
Canary Health, and the affected galleries.

## FlexLine 2.2.7 Text and Poster Gallery

The Text and Poster Gallery pattern now places its poster-gallery class on
both the Gallery block attributes and the saved figure. Without the class,
the demo showed five thumbnails. This is distinct from the Gallery comment
parsing fix in 2.2.6.

PHP syntax, PHPCS, the eight component CSS contracts, and the 1,291-declaration
equivalence check passed. The WordPress block parser verified one Gallery with
five images and the poster class in each demo fixture. The same markup was
saved as a temporary page-level correction on Testing Sample Modules on
The Gardens, Artisan Heights, and Desert Ridge. Chrome showed one poster in
each and opened the five-image lightbox.

There are no dependency, schema, or option changes. The retained 2.2.6 ZIP is
the code rollback package. After the Testing rollout, restore all three Sample
Modules pages to the theme pattern reference, then verify the installed
pattern on the normal demo URLs before recording a visual regression baseline.

## FlexLine 2.2.8 poster gallery opening and scroll

The 2.2.6 checks covered the corrected card markup and a local Sample Modules
fixture. The 2.2.7 checks covered the corrected five-image poster on three
Testing Sample Modules pages. The upgrade and rollback checks counted rendered
posters and verified data preservation. Those checks did not exercise every
poster on the public Photo Gallery pages, WP Rocket's first interaction, or
page scrolling after repeated opens and closes.

The Gardens on Testing served three legacy media-link galleries. System
Charlie served a WordPress lightbox followed by two legacy galleries. The
O’Connor Woods gallery capture included two WordPress lightboxes. The demo
responses used full app.css. WP Rocket delayed the lightbox scripts in each
optimized response. The local patch keeps only those scripts out of Delay JS,
binds legacy links immediately, and defers a requested legacy refresh until the
open lightbox closes.

In a local Chromium fixture using the captured gallery markup and exact hosted
WordPress modules, legacy galleries jumped from the opening scroll position to
the top. The rebuilt bundles preserved the position and allowed wheel
scrolling after repeated closes on desktop and mobile. The shared CSS also
keeps WordPress's scroll resets immediate during the overlay transition.
With an update requested while the legacy overlay was open, the previous
helper left the scroll lock on in all twelve desktop and mobile trials.
The updated helper closed normally and preserved scrolling in all twelve.

Removing the core focus initialization in the fixture reproduced the exact
hosted exception at Image view line 1, column 2796 and the persistent scroll
reset. A fixture-only change that cleared WordPress's selection before
optionally restoring focus resolved both. The hosted markup includes the
initialization directive. The live cause of the missing focus reference remains
unverified, so the FlexLine patch leaves the WordPress core script intact.

The Local Alpha WordPress demo compared the published 2.2.7 runtime ZIP with
the patched assets on one page. The patched runtime preserved the scroll
position in eight open/close cycles, split between desktop and mobile, and
the prior runtime reproduced the legacy scroll lock on both viewports.
The simulated WordPress focus fault reproduced the hosted exception and
the QA-only core proof cleared it on both viewports.

The release changes no saved content, settings, or dependencies. The retained
2.2.7 ZIP is the recovery package. The local comparison page and its WordPress
core proof stay outside the release. Before wider rollout, verify first click,
navigation, repeated closes and post-close scrolling on the Testing gallery
pages with normal optimization and with WP Rocket bypassed.

## 17 November — 2.2.9 Plain Text button fixes

Release the merged underline selector correction from PR #591 together with the
Plain Text padding correction. The four high-specificity zero-padding declarations
move to the text-link variation in theme.json, allowing child theme defaults,
saved Global Styles, and per-button spacing to participate in WordPress's cascade.
The conditional asset architecture review is excluded from this release.

`npm run build`, `npm run lint-style`, `node tests/component-css-equivalence.cjs`
(1,292 declarations), and `php tests/component-styles-contract.php` (eight cases)
passed. The unrelated generated block-extensions.js difference was discarded.
A read-only WordPress 7.2 Beta 5 probe generated parent zero-padding defaults,
child 4px overrides, and custom 8px overrides using WP_Theme_JSON. A temporary
browser CSS change equivalent to the four removed declarations on Brice Pointe
verified its existing saved 8px vertical/0 horizontal padding, the 3px underline
on hover and actual Tab keyboard focus, the visible arrow, and an individual
12px/16px spacing override. Reload restored the original site response; no site
files or saved content were changed. Evidence is retained in the workspace's
`diagnostics/flexline-229-release` directory. Hosted package/CodeQL checks and
published asset verification remain pending at this preparation commit.

No dependencies, database schema, settings, or stored content change. No plugin
upgrade or ordering requirement is introduced. Retain the exact published 2.2.8
ZIP for code rollback; it restores the prior button behavior without a database
restore. Installation-specific recovery packages and Fleet Canary Health/visual
checks remain part of the owner's deployment. This browser test is not a native
ZIP install/rollback acceptance test. Tag publication updates the production
branch through the existing release workflow; no site configuration is changed.

### Conditional assets Phase 5 — 2026-11-17 (non-publishable previews)

`codex/conditional-css-plan` now has a guarded WordPress <6.6 Plain Text compatibility
sheet found through installed-package acceptance. Final runtime commit `766ef0ab`;
preview ZIP SHA256 `02532a906779fa7053384c7cc2146062937bc0506c6aaa8bbe8ff8a62d79c821`,
344 files. The pinned package tool's `build --execute` passed. Preview version 2.2.9
is not a replacement for the already published release of that number.

Exact plugin artifacts, environment, commands, metrics and remaining gates are in
`CONDITIONAL_ASSET_ACCEPTANCE.md` and `.json`. Four old/new combinations and scoped
file rollback preserve synthetic content, after explicit PHP opcode cache resets.
No client installation changed. Actual editor acceptance is unresolved (blank iframe
also reproduces with released v2.2.9); further UI/cache/canary/GitHub gates remain.
No release tag, production-default change or deployment is authorized by this record.

### Phase 5 editor diagnosis follow-up — 2026-11-17

Isolated blank canvas to in-app browser Blob URL iframe navigation using standalone
HTTP/srcdoc/blob controls; native Chrome passes all three and renders the actual
candidate post editor. No runtime/package changes required. The editor gate remains
partial: synthetic slider Group markup needs correction, then full editor/Site
Editor interactions. See CONDITIONAL_ASSET_ACCEPTANCE.md for exact scope. Existing
package hashes remain applicable; no rebuild was required for documentation and
standalone diagnostic fixtures. Other UI/cache/canary/GitHub gates remain open.

Follow-up: use existing registered hero-slider and timeline patterns for editor
acceptance. Guarded seed helper PHP syntax passed; native Chrome renders both
without validation warnings. Hero Next/draft save and timeline Next were observed.
No runtime changes or package rebuild; full editor/Site Editor gate stays partial.

## Phase 5 existing-pattern follow-up — 2026-11-17

Actual Site Editor insertion, controls and save/reload now pass. Owner-authorized
Local `/testing/` runs the branch through isolated paths with its child theme retained;
the ten existing docs demo patterns pass 20 conditional/complete HTTP checks.
Shipped floor-plan media/filter/sort/mobile and real editor SSR pass. Shipped location
pagination/infinite/comparison/search plus REST and late stylesheet failure/retry pass.
Cold/warm synced-pattern requirements invalidate after an edit. Minimum WordPress
6.5.7 now has combined-stack location/floor-plan smoke coverage. No runtime changes;
local build and fixture syntax checks pass. Exact evidence, baseline Watch video
validation warning and restoration instructions are in CONDITIONAL_ASSET_ACCEPTANCE.md.
Page-cache/optimizer/CDN, authorized client canaries and hosted CI still gate release;
no production-default change, tag or client deployment occurred.


## Phase 5 acceptance closeout — 2026-11-17

Local/editor acceptance and hosted package checks are complete; FlexLine CodeQL and
both plugins' configured validation checks passed. The taxonomy checkbox concern
was reproduced as an attempt to select inside a collapsed dropdown. Opening it first
passes mouse/keyboard filtering and reset without runtime changes. Exact hosted ZIP
identities, Composer-generated differences, installed smoke results, CI run links and
reproduction steps are recorded in CONDITIONAL_ASSET_ACCEPTANCE.md and its JSON.
This supersedes earlier entries listing hosted CI/editor checks as unresolved.

Remaining release gates are actual page-cache/optimizer/CDN integration and authorized
client canaries/installation recovery. Keep production opt-in and all three PRs in
draft. No merge, tag, release or client deployment occurred. Documentation whitespace
and JSON parsing checks pass; runtime test suites are unchanged from the passing
package runs. The existing released-theme Watch video validation warning remains
separately documented, not silently repaired by this work.


## Local checkout and primary-term routing correction — 2026-11-17

The owner requested normal Local loading. The adapter was removed, its source retained
in local diagnostics, and `codex/conditional-css-plan` is now checked out in the actual
`wp-content/themes/flexline` repository. The old worktree is detached. Normal installed
plugins and the existing child theme load; candidate plugin substitutions are no longer
active. The archived local snapshot and its dead-branch tag remain intact.

Removing the adapter exposed an existing routing defect from `4d1d52e8` (April 20):
Core does not recognize `%primary_term%` as a leading text tag, so its generic term
rule precedes page rules. This intercepted both real pages and the regression pages.
The theme now enables Core's verbose page handling for a leading `%primary_term%`,
both during init/request parsing and during rule generation (including after Core
resets its flags). Real pages take precedence; nonexistent page matches fall through
to post rules. Existing tag/query semantics, permalink settings and content are unchanged.

Verification: real Core generation passes primary-term, prefixed primary-term, normal
post-name and numeric-year structures via `wp eval-file tests/primary-term-permalinks-integration.php`.
All nine primary-term resolver contracts pass. PHP syntax/PHPCS and `git diff --check`
pass. After `wp --url=http://mylifesite2026.test/testing/ rewrite flush`, About Us, FAQ,
regression index, Heroes and Floor Plans return HTTP 200 at their original URLs, as do
two existing category/post URLs. Only the testing subsite's rules were flushed.

For another affected site, refresh its permalink rules once after installing this fix;
do not flush on every request. Reverting code requires regenerating that site's rules
as well and may restore the original routing defect. No content/schema migration is
needed. The earlier conditional-asset ZIP hashes and full acceptance runs describe the
prior commit, not this additional PHP routing change. No release or client deployment
has occurred; external rollout gates remain open.

## Gallery PDF markup and toggle contrast — 2026-11-17

Removed the unsupported hard-coded `aria-label` from the floor-plan toggle pattern's
PDF button. The installed WordPress 7.2-RC1 block library reproduced the old markup's
validation failure; the corrected button parses with zero validation issues and
remains valid after serialization/reopening. Font-size classes, PDF text, download
icon and styling are unchanged. Existing inserted copies still require normal block
recovery; no saved page content is migrated.

Selected visibility toggles now pair `primary-dark` backgrounds with `base` text.
The production build passed; both full app CSS and conditional tail CSS are retained.
Browser checks on the Local Galleries page confirm 2D and 3D each use white base text
on the dark selected background; unselected buttons retain their gold background
and dark text. No JavaScript changes are included. PHP syntax and diff whitespace
checks pass. Prior artifact hashes describe the earlier commits; this change needs
its own hosted package checks. No version bump, release or client deployment.

Recovery is a code/package revert; it does not require restoring a database. The
markup correction affects new pattern insertions and does not reverse user recovery
of existing blocks. Evidence is retained in local diagnostics as
`pdf-button-validation.txt` and `toggle-base-contrast.jpg`.

## Intro image and video modal correction — 2026-11-17

The Text and Video intro had `enableModal=true` but omitted the frontend
`enable-modal` trigger class. Added the class to the source pattern and derive it
from the enabled image setting during server rendering, so existing saved copies
without the class also bind correctly. Disabled images remain unchanged. The plain
Text and Image intro now uses `linkDestination=none` and no anchor around its image.
Existing inserted plain-image links are not migrated or removed automatically.

Local verification: rendered source patterns have zero anchors; the video pattern
has its modal class and media URL. Saved image probes with enableModal true/false
pass. Browser testing of the Modules demo opens the configured Loom embed URL and
Escape closes the modal and returns focus to the trigger. This verifies modal
routing and dismissal, not external video playback. PHP syntax, targeted PHPCS and
whitespace checks pass. Screenshot: local diagnostics `intro-modal-fixed.jpg`.
No JS/CSS rebuild is needed for these PHP-only changes. Recovery is a code revert;
no database migration or dependency change. No release or client deployment.

## Environment-independent conditional delivery — 2026-11-17

Owner requested conditional CSS work immediately when deploying this branch.
Changed the absent-option default to true for every environment; explicit option
and filter opt-outs and compatibility fallbacks are unchanged. Environment type
continues to control diagnostics only. No built assets changed or rebuild needed.
Deployers should purge page/optimizer/CDN caches once to regenerate cached HTML;
asset URLs already use filemtime versions. For WP Rocket, clear its page cache and,
when Remove Unused CSS is enabled, its used CSS after deployment. Then purge
SiteGround Dynamic Cache and any separate CDN page cache; verify fresh anonymous HTML.
No automatic global cache purge or DB
migration is introduced. Recovery: revert the change or save a false option, then
purge cached pages. No merge, release tag, or client deployment is included.

Validation: component delivery contracts cover local, development, staging and
production defaults, saved opt-out and filter override, plus existing component,
fragment and compatibility scenarios. PHP syntax and targeted PHPCS are checked.

## Automatic conditional-assets cache migration — 2026-11-17

Supersedes the manual-purge-only guidance above. Owner requested an automatic,
one-time purge without logging into each site. Added a fixed-revision per-site
migration on init (frontend/cron/admin/CLI). It clears enabled WP Rocket used CSS,
minified files and page cache, followed by Speed Optimizer's site-path purge API.
Completed stages persist; failures retry after five minutes with a short lock.
Multisite scans wake pending FlexLine sites through their own uncached cron URL,
in batches, avoiding reuse of a different site's Rocket container. No privileged
HTTP endpoint, credential or capability override is added. Unknown CDN providers
are not purged. New code starts on the next fresh WordPress bootstrap, not inside
an already-loaded deployment request. Blocked loopbacks remain pending.

Validation: isolated provider lifecycle contracts and PHPUnit cover first run,
repeat requests, absent providers, failure/retry, lock expiry, site-scoped URLs,
network selection, completion confirmation and non-recursive cron workers.
PHP syntax, targeted PHPCS, existing component contracts and the full PHPUnit suite
are run before push. Real hosted SiteGround cache invalidation remains a canary
check; local tests verify the API calls and lifecycle, not a hosting-cache purge.
Recovery: revert code; completion records contain no content and need not be
removed. Clearing this revision option deliberately re-arms it and should only be
done for a manual retry. No release, client deployment or third-party edits.


## FlexLine 2.2.10 release — 2026-11-24

Owner authorized merging `codex/conditional-css-plan` and publishing its release.
This supersedes historical draft-only/no-publication directions for this branch;
it does not authorize separate client installations or companion-plugin releases.

Scope: conditional component delivery and editor/dynamic-fragment handling;
environment-independent defaults with one-time WP Rocket/SiteGround cache
invalidation; primary-term page routing; intro image modal/link corrections;
gallery PDF and hero video saved-markup fixes; selected-toggle contrast and
Content Shift margin precedence; the absolute-position utility; and the reviewed
Brice Pointe Light/Dark/Diffused/Dropdown dark-plum shadow defaults.

Version headers and package metadata align at 2.2.10. Node 24.19.0/PHP 8.2.29:
`npm run build`, JS/SCSS lint, PHPUnit (49 tests/182 assertions), JS tests
(66 tests/5 suites), primary-term/schema/component contracts, CSS equivalence
(1,301 declarations), provider-present/absent cache lifecycle contracts, and
vendored packaging/workflow guard tests passed. JSON parsing and diff whitespace
checks pass. Hosted checks and tagged asset verification will be recorded after
publication; earlier acceptance evidence remains explicitly tied to its own
commits and artifact hashes.

No dependency upgrades or destructive schema/content changes are introduced.
Existing child-theme and saved Styles overrides continue to take precedence.
Companion Location Sync/Floor Plans branches remain optional for their new
fragment integration; existing conservative fallbacks remain available.
Retained exact prior release assets under `/private/tmp/flexline-229-recovery-20261124`
include the published ZIP, release receipt and SHA256SUMS. Code rollback is to
v2.2.9, without restoring a database; retain current content/settings. Purge
page/optimizer/CDN caches after rollback and regenerate permalink rules on sites
using the corrected leading primary-term structure. One-time cache completion
markers are additive and do not need removal for rollback. Unknown CDN caches
are not cleared by the theme. Real hosted cache invalidation, per-installation
recovery artifacts and client Canary Health/visual checks remain rollout checks;
local tests do not certify those integrations. The authorized tag workflow
promotes verified ZIP bytes to the existing production branch used by DFG.

Owner confirmed patch version 2.2.10 and explicitly authorized the manual merge
override after passing checks. This is a one-time merge authorization; repository
protection settings remain unchanged.

## FlexLine 2.3.0 preparation — 2026-12-01

The theme header and readme declare WordPress 7.2 under `Tested up to`.
The theme header, Composer metadata, npm package, and both npm lockfile
version entries declare 2.3.0.

The runtime packaging tool's configuration check read version 2.3.0.
`git diff --check` passed. PHPUnit passed 49 tests with 182 assertions,
and `npm run test:js -- --watch=false` passed 66 tests under Node 24.19.0.

Final WordPress 7.2 acceptance and tagged package verification remain
release steps.
