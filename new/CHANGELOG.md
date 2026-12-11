# Changelog

All notable changes to the Omkar Kardile portfolio are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.6.3] — 2026-11-13

### Changed

- **The /for pages got their refinement pass**, from a rendered-page audit at desktop and 375px. Five fixes: (1) the title block stops cramming the specimen disclosure, the role and the format into one run-on paragraph — H1, then the role on its own line, then the format line, with the specimen disclosure set apart in small muted text; (2) the three proofs render as cards — border, the stack as chips instead of a dash-joined line, the verified-scan line in its own mono row, and a links row per card so a reader can open the live products (the management app, the café, the client demo) rather than only the repos; (3) the notes hang properly — a two-column grid puts the body under the title, not under the number, on every width; (4) the honesty footer stops being a four-line wall — three scannable mono rows; (5) the header labels wrap cleanly on narrow screens instead of colliding mid-phrase. The resume link follows the [1.6.2] Drive-file call and reads it from `site.ts`'s socials — the same field every other Resume button uses — so it can't drift. `scripts/capture-for-pages.py` captures both pages at both widths as audit evidence, and the 10-check verifier holds every exact phrase (SPECIMEN · NOT AN APPLICATION, CLAIMS NOTHING, the manifest line, the Drive link, noindex) through the restyle.

## [1.6.2] — 2026-11-24

### Changed

- **The Resume button opens the Drive file again.** By the candidate's own request, every human-facing "Resume" link — the nav, the home CTA, AskOmkar's CTA bar and answer bank, the receipt footer, the /for pages, /llms.txt's contact block — points at the Google Drive file (`https://drive.google.com/file/d/19PxUGcMTALOfNKFbVObd4E0xLKVGGWkZ/view?usp=drive_link`), the destination the portfolio carried before [1.5.4] moved it on-site. The one-source rule holds: the Drive href lives once, in `site.ts`'s socials (plus the answer bank's shared link constant), so nothing can drift. The on-site `/resume.pdf` stays hosted and the `/resume` print route stays in the sitemap — parsers and assistants that want the file directly still get it — and the two copies render from the same data files, so they cannot disagree. The [1.5.4] verifier checks that asserted the on-site link are updated in the same pass: the home-page check now asserts the Drive link is the one rendered, and the /for-pages check asserts the Drive link is in the body.

## [1.6.1] — 2026-11-13

### Added

- **The .docx copy.** Some portals want Word — `scripts/build-resume-docx.py` prints the same one source into an ATS-safe .docx (single column, real text, plain headings, no tables), with the same assertions: contact from site.ts, no phone, the keyword staples present. It lands in `download/resume.docx` and regenerates from the data, so it can't drift from the PDF the way typed copies do.

### Changed

- **The resume is parser-safe now.** An extraction review of the printed PDF (the same way many ATS parsers read it) found tracked headings splitting into "S UMMA R Y" and joined text runs gluing words like "ERPthat": section headings are plain words with no letter-spacing, roles and education are single inline lines instead of flex rows, the Projects heading lost its decoration, and the print script now refuses a PDF whose text extracts with glued words or missing headings. The repo-manifest file counts stayed on the site — the resume says what each product does for a real person instead. The keyword staples a parser looks for (JavaScript, HTML5/CSS3, REST, Git, MongoDB and the rest) joined as a resume-only line, every one grounded in the resume's own earlier skills section. The phone number left the printed page — email is the contact, and the vCard QR on /receipt carries the phone for anyone who wants it.
- **The /for pages claim nothing.** The two seeds were the agent's picks, not applications that went out, so they carry sent dates no more: they are relabeled **specimens** — "SPECIMEN · NOT AN APPLICATION · UNLISTED", "NO DATE — CLAIMS NOTHING" — and the committed data file holds no sent dates at all. Real targets live in `src/data/applications.private.json`, gitignored, merged at build time and capped at five with the specimens; a fresh clone without the file builds fine. The [1.6.0] wording that called the slug "the tracker" while the pages "count nothing" is corrected in the same pass: the slug names which application a page was written for; counting waits for the analytics work.
- **The /now lead card** stopped being a ~450-word changelog run-on: the latest release, the one before it in a sentence, and the CHANGELOG link for the rest.
- **The ledger freed a slot the honest way.** "Liquid Glass apps: rehost or retire" was a decision waiting to be made — it is retired as a correction in [1.6.1]: the apps stay in the old codebase as history, the entries stop pointing at them (nothing renders the old app links), and the attention goes to what shipped. A new owed entry took the slot and states the real dependency: the resume renders experience bullets only for orgs whose facts exist in `resume.ts`'s `roleBullets` — the SWAAS, Arrow and Bharat lines are waiting on the candidate's own three-to-four true facts each, and nothing ships as placeholder.

## [1.6.0] — 2026-11-13

### Added

- **Pages for the actual reader.** `/for/<company>` — one unlisted page per real application target, from one data file (`src/data/applications.ts`): three teardown notes on the company's product, written from its public documentation only, the three shipped proofs that match the role (each carrying its verified repo scan), the fit paragraph and the resume. `noindex`, outside the sitemap, and the slug doubles as the tracker — the URL that got opened tells you which application worked, with the caveat printed on the page itself: email link scanners inflate counts, so the pages count nothing. `dynamicParams = false` means only seeded targets exist; a bogus slug 404s. Two seeds, both chosen for product overlap with what is already shipped and repo-verified: **Zoho Books** (counter-sales lane, e-invoice status as an invoice-list column, the udhar ledger Books doesn't offer) and **Razorpay** (Single View Reconciliation beyond Optimizer, a one-screen simple mode for Route, settled-vs-pending leading the dashboard home). At most five targets, enforced by `scripts/verify-for-pages.py` — these ride on applications actually going out, and a stale page is worse than none.

## [1.5.9] — 2026-11-13

### Added

- **One source, many outputs.** The resume is a route now: **/resume** renders from `src/data/site.ts` — contact (email, phone, location, URL), roles, the first four live projects with their verified repo scans, skills — plus the education rows only the resume knows (`src/data/resume.ts`); single column, real text, one page, ATS-safe by construction. `scripts/build-resume-pdf.py` prints the route to `public/resume.pdf` and refuses to ship a second page or a drifted contact line. **/llms.txt** compiles the facts, the builds with their repo scans, the routes and the dated ledger for assistants, from the same data files, at build time. **/receipt** — the candidate receipt: thermal-receipt styling in Fragment Mono, the three best proofs with verified stacks, the totals (including "unverifiable claims: 0"), the open promises with their dates, and a vCard QR generated at build time from site.ts's own contact fields (`scripts/build-receipt-qr.py`) — the page is fully static, so nothing about a visit leaves the browser.

### Changed

- **The ledger worked.** "Resume cut to one page" is settled, stamped [1.5.9] — the cut had quietly shipped, but with a drifted contact line: the old PDF carried `omkardile84@gmail.com` and `omkardile-portfolio.vercel.app` against the site's real email and `omkardile.is-a.dev`. The rebuild renders the contact from the same fields as every other page, so it can't drift again. New owed entry, dated: the **SSShopee GST receipt credit** ("Software by Omkar Kardile" + QR on printed bills) — waiting on the family's sign-off and a read-only endpoint. Open count stays at five.
- **PatelNetworks' stack line** — flagged as evasive-by-contrast by a cold recruiter-read of the live site: the vague "E-commerce platform" line now leads with the manifest-verified stack from the [1.5.8] repo scan (Next.js 16 · React 19 · Prisma 6 · Tailwind CSS 4 · Razorpay payments · GST invoicing). `/resume` and `/receipt` joined the sitemap. The /now bench narrative caught up with itself — it still opened with "[1.5.7] just shipped" two versions later, the same typed-marker drift the ledger polices; it now leads with the one-source outputs and keeps the older versions in their order.

## [1.5.8] — 2026-11-13

### Changed

- **The colophon and the reading room widened from "this site" to everything built.** /colophon now opens with **01 / The fleet** — every build on one row (the portfolio plus all ten projects from the one source in `site.ts`), each row with a repo scan overlay: `scripts/curate-builds.py` (new, committed) clones each build repo and verifies the stack from its own manifests, counts tracked files, and extracts font names only where the code references them — SSShopee runs Unbounded, Schibsted Grotesk and Noto Sans Devanagari; ServePoint sets Inter with Instrument Serif; HandOff pairs Caveat and Newsreader; the two building projects say "no public repo yet" instead of pretending. 02–05 keep this build's own receipt in detail (type, ink, motion, machine). The /library reading room gained an **"Across the builds"** shelf — every build repo's README and design-system README rendered whole at build time, capped at 64 KB with truncation flagged and the uncapped original linked — and the typed "of 29 public repos" became a scanned, computed count (**35** source repos), logged on /now's ledger as a settled correction.

### Added

- `src/data/builds.ts` — generated across-builds index (9 build scans, 10 shelf docs), regenerated by `scripts/curate-builds.py`; `scripts/verify-buildscope.py` — the buildscope verifier.

## [1.5.7] — 2026-11-13

### Changed

- **/now's off-the-clock sections got honest and grew.** The player no longer pretends to stream: the status is a real state machine (`now-playing` / `last-played` / `paused`) and the featured track wears the truthful **LAST PLAYED** label — the ink disc (grooves in `--fg`, theme-inverting, compositor-only) spins only when the state actually says playing, and reduced-motion machines get a still disc. The rotation swapped to the November queue — Her's ("Harvey", plus the full *Invitation to Her's* EP queued as one), Niyam's "zikr", and the cut-exempt "Something About Us" wearing an ON REPEAT chip. The bag grew genre chips (Marathi · Romance · Manga · Design) and four additions: **Vapurza** (V. P. Kale), Durjoy Datta's campus romance, and Berserk + Vagabond for the panel craft. Sharpening picked up ServiceNow, Devanagari typography and design tokens. A new **"On the side"** section names the other two hobbies (film, games) honestly — rotating too fast to fake a live feed. Ko-fi joined the socials everywhere through the one source (`site.ts`); /now renumbers (Learning → 07, Elsewhere → 08).

## [1.5.6] — 2026-11-13

### Added

- **The ledger — /now's accountability section.** An udhar book for the site's own promises, in the spirit of the credit ledger SSShopee built for a real shop: an **OWED** page (open promises, each with the date it was logged — the Sutra five-person test, the one-page resume cut, Figma view-links, the SSShopee/PatelNetworks card screenshots, the Liquid Glass rehost-or-retire call; **five lines, maximum**) and a **SETTLED** page (closed entries stamped with the CHANGELOG version that closed them, corrections included — the 82-vs-72 answer-count drift [1.5.4], the library count that leaned on a fork [1.5.4], the assistant's overclaims [1.4.5], plus the promises the pointer and AskOmkar work paid off). The counts render from the data arrays, never typed, and `scripts/verify-ledger.py` fails the build if more than five lines stay open, if a `logged` date isn't a real ISO date, or if a stamp names a version the CHANGELOG doesn't have — because a stale ledger is worse than none. /now's later sections renumber to make room (Looking for → 03 … Elsewhere → 07).

## [1.5.5] — 2026-11-12

### Fixed

- **The custom pointer is anti-aliased.** The 6px ink dot and the 32px wireframe ring are tiny composited boxes animated at fractional pixel offsets and rotations every frame — at their raw sizes their edges stair-step on 1×-DPR screens, worst on the ring's 1px corner arcs. Both now raster at **twice their visual size** (12px / 64px elements, borders and halos doubled to 2px, radius to 8px) and scale back down **0.5 inside Cursor's per-frame transform** — the compositor then resamples a doubled raster at every fractional offset, so edges render smooth. Visual geometry is unchanged: same 6px dot with its 1px halo, same 32px ring with its 1px border and 4px radius, same press/link/label scales (the scale lerp still works in visual units; the factor folds into the written transform only). The chip and hint are deliberately untouched — glyphs are already anti-aliased by the font rasterizer, and downscaling them would blur text.

## [1.5.4] — 2026-11-10

### Changed

- **The case studies stopped advertising what isn't done.** A section whose only content is unfinished evidence ({type: 'slot'} or an unfilled table) now collapses **entirely in production** — no more "Who it's for" as a bare heading on all three studies, no more "Usability test" as a one-line placeholder, and the survivors renumber 01..N so there is no numbering gap. Development keeps every section as dashed placeholders, so the work queue is unchanged. Taar's "Research" section — which is design rationale, no users involved — is retitled **"Design rationale"**, and its role line drops the "UX research" claim.
- **The Taar and Sutra prototypes are embedded on their case studies.** They already ran on this site (`/uiux/<slug>/prototype`); the case studies just never pointed at them. New chrome-free embed stages (`/uiux/<slug>/prototype/embed`, noindexed) pin the app to the DeviceFrame iframe — header, AskOmkar pill, view notice and footer all suppressed; the site header's own-chrome list learned the /embed routes. "Try it" renders after Wireframes on both studies; Ghar stays honest (no prototype yet, so no embed and its "deploy separately" next-step stays).
- **Every page has its own share card.** /now, /colophon and /library carried the home page's og title/url/image, and /uiux plus the case studies had og tags but the home's twitter block. All seven routes now declare their own `openGraph` and `twitter`, and the seven referenced `/og/*.png` images actually exist now — 1200×630 cards rendered by `scripts/gen-og-images.py` from the site's own ink system (per-page accent: uiux orange, Taar navy, Ghar terracotta, Sutra blue).
- **The library stat stopped leaning on a fork.** `edit` (the FMHY docs mirror — 186 of the 423 markdown docs, torrent-site notes in the visible list) leaves the curated index. The stats line computes honestly: **7 of 29 public repos · 237 markdown documents · 3 design systems**. A short note under the section now pre-empts the AI question — AGENT_LOG, CLAUDE.md and PROMPT.md are on purpose; the tools draft, Omkar decides, and the decision docs make the split auditable.
- **The colophon's answer count is computed, not typed.** "82 pre-written answers" vs /library's "72" was two real numbers describing different banks — the served bank is 82 (72 hand-written + 10 derived from the project data). The colophon now imports the bank and renders the split, so the two pages can't drift again.
- **Skill chips wear the verified-claims rule.** UX Research, Usability & User Testing, Framer and Native iOS have no shipped evidence on the site — each is now marked **"· learning"** on its chip, with a one-line legend ("evidence pending, the receipts land as they ship"). Everything unmarked has receipts.
- **AskOmkar downloads nothing on chat open.** The 700ms-after-open model warm-up is gone; opening the drawer is free, chips answer with no model at all, and the first free-typed question is answered **by keyword immediately** while the ~23 MB model warms in the background (with a progress line) — later questions match by meaning.
- **Home copy de-jargoned.** "Links point only to verified destinations" (process talk) becomes "Every link opens the real thing."

### Added

- **Resume at /resume.pdf.** The Google Drive link — clunky on mobile, blocked on some corporate networks — is replaced by the PDF hosted on-site (same file, verified); the nav, the contact links, AskOmkar's CTA bar and the answer bank all point at it.
- **"last commit" chips on the live work cards.** The five shipped projects backed by public repos (SSShopee, ServePoint, PatelNetworks, tech // site, HandOff) carry their repo's last-push date, fetched from each repo's commits Atom feed at build time (revalidated daily — the uncapped HTML-side feed, not the 60/h REST API); a failed fetch omits the chip instead of lying.

### Fixed — 2026-11-11

- **AskOmkar never pulls ~23 MB on a metered connection.** When the browser reports Data Saver on, or an `effectiveType` of slow-2g / 2g / 3g (Network Information API — Chromium only; Safari exposes none of it and keeps the default warm-up), the first free-typed question no longer starts the model warm-up at all. Keyword matching carries the drawer for the whole session, and the answer says why the on-device matcher stays off.
- **`scripts/` can no longer be silently dropped.** The repo's `.gitignore` listed `scripts/` under sandbox infra — so verifier and generator scripts written between sessions never got committed unless force-added, and each session rewrote them from scratch. The ignore is gone; `verify-154.py` (the 47-check production verifier), `evidence-154.py`, `gen-og-images.py` and `askomkar-embed.mts` stay tracked. Re-run against production on 2026-11-11: **47 passed, 0 failed**.

## [1.5.3] — 2026-11-10

### Added

- **/library "03 / The sites" — "What my sites run on."** The section that cataloged only this portfolio's data files under "What the site runs on." now leads with every site and app, this one included: **11 rows — the portfolio plus all 10 projects** carried straight from `src/data/site.ts` (title, status, year, stack, summary, links; the portfolio's machine line comes from /colophon). Guide-like by design: the stack sits **in plain sight on each row** — "runs on Next.js 16 · TypeScript · Prisma 6 · Supabase PostgreSQL · Tailwind CSS 4" — no unfolding needed, with the status colored on the line (live in green, building muted) and the full story plus the real links on unfold. The stats line is computed from the data, not typed: **11 sites and apps · 9 live, 2 building**. Unfolding the portfolio row tells the site's own story and links the receipt (/colophon), the source repo and /now.

### Changed

- **The data files stay, retitled "04 / Collections — This site, file by file."** The seven build-time-stat rows (`site.ts`, `uiuxProjects.ts`, `hand.ts`, `vectors.json`, `globals.css`, `cursor.css`, `matcher.ts`) keep their computed numbers under a line that says what they are: the data files the portfolio itself renders from. The hero, the metadata description and the file comment now name the wider scope — the docs across the repos, the zips, and the sites guide.

## [1.5.2] — 2026-11-09

### Changed

- **/library "02 / Across GitHub" is curated down to the point.** Of the 29 public repos, the index keeps the **8 where the docs are the point** — the 3 design systems (handOff, servepoint, ecommerce-5.2), the doc libraries (edit, patel-networks, ecommerce-5.3) and the project collections (sss-erp-hybrid, tech-site) — 423 markdown documents. Out: the 19 README-only repos ("the rest are repos, not docs", the stats line says), the notes vault (obsidian) and the personal archive (dear-abantika-lts), plus omkardile-portfolio itself — the reading room already renders its docs whole. Section retitled "The systems and the collections."
- **Same-day polish.** The sss-erp-hybrid description loses a stray backslash ("my brother's business"), the /library metadata and file comment name the curated scope and the zip buttons, the /now bench card stamps [1.5.2], and the curation tightens on a second pass — obsidian (the notes vault) and dear-abantika-lts (the personal archive) leave the index. Every download button click-tested: all three ZIPs land as valid archives (entry counts, relative paths, CRC).

### Added

- **Design-system download buttons — right on the rows.** Each of the three `design-system/` repos carries a **"download ↓ N" chip directly on its row**, visible without unfolding anything. Clicking it fetches the folder's real files — complete file list, all extensions — from `raw.githubusercontent.com` and assembles a proper ZIP **in the browser**: a dependency-free store-method ZIP writer (CRC32 table, local file headers, central directory, EOCD) in `src/components/DesignSystemDownload.tsx`, ~150 lines, no jszip, no third-party download service. The chip never folds the row it lives in — the accordion manager (`DetailsAnimate`) now yields clicks on interactive content inside any summary, matching what the UA already does natively; progress shows in place ("zipping 7/23"), success flips it to "zipped ↓ N", and a failed fetch turns the chip itself into a link to the folder on GitHub.

## [1.5.1] — 2026-11-09

### Added

- **/now listening — the state and the playlists.** The status row now carries a state: `playing` renders the green dot with the NOW PLAYING label, `paused` swaps it for a hollow ring and PAUSED — one field on `nowPlaying` in `src/data/now.ts`, and the page's date stamp vouches for it. Below the rotation, a **THE PLAYLISTS** block links the two real playlists, each verified live before shipping: **"Vibin' in Classroom"** (Apple Music, 69 tracks) and **"🎶🎧📺 mixtape"** (YouTube Music). "Vibin' in Classroom" is also embedded in place — the actual Apple Music iframe, sandboxed exactly as shared, lazy-loaded (`loading="lazy"`, so it never touches LCP), transparent background, with a `title` for assistive tech.

## [1.5.0] — 2026-11-09

### Added

- **/library goes repo-wide — "02 / Across GitHub".** The library was scoped to this portfolio's own docs; it now indexes **every public repo**: all 29 repositories scanned live (treeless `git clone --depth 1` each, `git ls-tree` over the full trees), yielding **541 markdown documents** and **3 dedicated design systems** (`handOff`, `servepoint`, `ecommerce-5.2`) plus doc libraries in `edit` (a 182-doc VitePress site), `obsidian` (the notes vault), `patel-networks`, `ecommerce-5.3`, `tech-site` and more. Each repo is a reading-room accordion with its kind (design system / docs library / notes vault / doc collection), a one-line description drawn from the repo's own README or metadata, real stats (branch · file count · markdown count), linked collection folders (`design-system/ ×23`, `docs/ ×43`…) and up to twelve per-document blob links with a "+ N more in the repo" tail. The index lives in a generated data module, `src/data/library.ts`, produced by `scripts/gen-library-data.py` from a live scan — stats on the page are computed from that data, never typed; `node_modules` READMEs are excluded from every count. Order is by document count, heaviest first. "03 / Collections" (what this site runs on) renumbers accordingly.

### Changed

- **/library hero and metadata** now state the wider scope: the docs live with the code they describe — on this site *and* across every repo — and the closing line stamps the index date ("the GitHub index generated November 9, 2026") next to the build-time statement.

## [1.4.9] — 2026-11-09

### Added

- **/library — the docs, as shipped.** The repo's system documents, rendered whole on-site: **design-system.md** (new, first-party — one ink on one paper with every token value from the shipped `:root`/`html.dark`/`html.uiux` blocks, the Archivo/Fragment Mono job split, the motion tokens, and the a11y discipline) joins **custom-cursor.md** and **README.md** as a live document; each sits in a reading-room accordion (`lg-row`, so the 420ms fold animation applies) with its real build-time metadata — path, line count, KB — and a link to its source blob. The CHANGELOG card parses its own history: version count, latest release, and the newest entry rendered verbatim. **02 / Collections** catalogs what the site runs on with stats computed from the actual files at build time — `site.ts` (projects/roles/skills), `uiuxProjects.ts` (3 case studies), `hand.ts` (pre-written answers), `vectors.json` (its real size on disk), `globals.css`, `cursor.css`, `matcher.ts` (line counts). No number on the page was typed by hand. Rendering is a dependency-free markdown→React renderer (`src/lib/md.tsx`) written to the docs' known subset — headings, tables, lists (with true `start` numbers and one nesting level), fenced code, inline styles — so no parser dep enters the tree and nothing is ever `dangerouslySetInnerHTML`.
- **/now grows the personal sections.** The dated present now covers the rest of the day: **03 / Listening** (a green-dot NOW PLAYING row plus the current rotation, five tracks with per-track notes and a "roughly by plays" stamp), **04 / Reading** (the shelf), **05 / Learning** (what's being sharpened, tied to the site's own stack — WebGL/GLSL, variable font axes), and Elsewhere renumbers to 06. All of it reads from a new data module, `src/data/now.ts` — keeping /now honest is a one-file edit, and the page's date stamp is what vouches for the entries.
- **Footer + sitemap** carry the Library link (the meta corner is now Now / Colophon / Library / Back to top / Cursor toggle), and `sitemap.xml` lists `/library` at priority 0.6.
- **README refreshed alongside the library**: the route table lists `/now`, `/colophon` and `/library`, the structure tree names the three meta pages, and the stale motion note ("no reduced-motion kill switch", true before [1.4.7]) now describes the shipped behavior — always-on site motion, with the footer Cursor toggle as the pointer's explicit override.

## [1.4.8] — 2026-11-09

### Added

- **/now — the dated present.** A nownownow-style page that says what's being built and what's being looked for *at this exact moment*, with a visible "Updated November 2026" stamp so it can go stale honestly. Every claim derives from repo data: the bench holds the portfolio itself (recently [1.4.6]–[1.4.7]) plus the two `status: 'building'` projects from the work data (Full-Stack Food Ordering App, Real-Time Chat App), "Looking for" reuses the homepage's open-to statement verbatim with the email CTA (hint: "Opens mail app"), and "Elsewhere" carries the socials with per-label hints.
- **/colophon — the maker's receipt.** How the site is made, in five sections: **Type** (Archivo — one variable family whose wdth axis is the wave hero's own variable; Fragment Mono as the readout voice, including the cursor's chips and hints); **Ink** (the `--fg`/`--bg` token system, accents kept in their lanes — dev blue / uiux orange — with **live swatches that render from the real custom properties**, so toggling the theme flips them in place, which is the section's argument made visible); **Motion** (always-on philosophy — Lenis, reveals, progress hairline — and its one exception, the per-frame hit-tested pointer with the [1.4.7] footer toggle); **Machine** (Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Lenis on Vercel, the CHANGELOG discipline, and the AskOmkar retrieval-not-generation story: 82 pre-written answers, offline MiniLM 384-dim embeddings, runtime embedding of only the question in-browser, honest fallback); **Receipts** (source repo, the changelog itself, /now).
- **Footer links** — "Now" and "Colophon" joined the shared footer's links row on every page that renders it, next to "Back to top ↑" and the cursor toggle. Deliberate placement: the header stays the recruiter path (Work / Skills / Experience / Contact / Resume / UI/UX); the meta pages live in the quiet corner.
- **Sitemap** carries both new routes (priority 0.6).

## [1.4.7] — 2026-11-08

### Added

- **Footer motion-preference toggle — "Cursor: auto / on / off"** on both sites (the dev footer's bottom row, the /uiux credit line). The site's motion philosophy is "always on" (Lenis, reveals, the progress bar run for every visitor), but the custom pointer still honored the OS reduced-motion request — which silently hid it, and every hint chip, from visitors whose OS has "Animation effects: Off" (Windows) or Reduce Motion (macOS/iOS). **"on" overrides the OS**, "off" forces the native cursor, "auto" (default) follows it. The toggle is styled as a quiet footer link and labelled "Cursor" on purpose: it currently scopes to the pointer, the only motion that consults the OS preference.

### Fixed

- **The cursor's activation gate now treats an explicit visitor choice as the authority.** `Cursor` reads `localStorage('motion-pref')` as React state and re-inits live on the toggle's `'motion-pref'` event — flipping the toggle switches the pointer without a reload, and the choice persists across visits. This is the fix for "can't see any diff": on machines where the OS asks for reduced motion, the entire 1.4.6 pointer work (site-wide replacement, hint chips riding the pointer) never appeared at all. Verified end to end on an emulated reduced-motion OS: footer click → pointer live → dot tracks → native cursor hidden; "off" hands it back; the choice survives a reload.

## [1.4.6] — 2026-11-01

### Added

- **The custom cursor is now site-wide — it replaces the native pointer on every route, not just /uiux.** The /uiux-only cursor (per-frame `elementFromPoint` hit-testing, dot + trailing wireframe ring) is mounted from the root layout as `Cursor`, and the shell-scoped rules became global: dev portfolio, /uiux, and the AskOmkar pill/drawer all answer to the same pointer. Over the drawer it keeps working — CTAs grow the ring, the pill carries a hint — and form fields still hand back the native I-beam (`is-out`). Touch and reduced-motion keep the native cursor everywhere, unchanged.
- **Hint seeds on the main site's non-obvious CTAs** (the quiet-guide rule from 1.4.1 finally applies outside /uiux): the AskOmkar pill — *"Pre-written answers · runs locally"*, the header resume link — *"Opens PDF"*. ThemeToggle's already-planted *"Switch theme"* hint is now actually read (it was inert on the dev portfolio, as its own comment admitted). Obvious CTAs — nav links, project links, the burger — stay clean.

### Fixed

- **The hint caption is anchored to the POINTER now, not the element box.** On wide CTAs the element-anchored caption floated far from where the visitor was looking, and next to adjacent CTAs it read as nobody's annotation — "can't see which element". The caption now rides beside the pointer (right of, below; flips above near the viewport floor, left near the right edge), driven by the ring's lerped position so it glides; it still only lives while the per-frame hit test returns that CTA.
- **The chip/hint font silently never resolved.** They render in a body portal — outside every shell scope — so the shell-scoped `var(--mono2)` computed to nothing and the label fell back to an inherited font. The global `--mono` (Fragment Mono) is set explicitly in cursor.css.
- **Dead code removed:** the engine's `initCursor` follower — its `#cursor` host element never existed in the markup, so it never ran; the main site's only cursor was the native one. The misleading "never hides the native cursor" note went with it.

### Changed

- Cursor styles moved from the /uiux stylesheet to global `src/app/cursor.css` (same token colors — `--fg`/`--bg` — so the pointer re-inks itself with every theme). `UiuxCursor.tsx` is superseded by `src/components/Cursor.tsx`. Verified in Playwright: **19/19** global-cursor checks (dot 1:1, native hidden, pill/toggle/resume hints beside the pointer, drawer CTAs live, input I-beam, single instance on /uiux, "View" chip centered), plus regressions green: answers **20/20**, chat/cursor smoke **5/5**. `npm run build` green.

## [1.4.5] — 2026-11-01

### Fixed

- **AskOmkar handed visitors dead links — three distinct 404s.** `/uiux/relay` has no page (only the prototype is routed), and `/uiux/lethe` and `/uiux/stoop` were never routed at all — yet `lethe-study`, `stoop-study`, `fun-fact`, `relay-study` and `ai-experience` all pointed at them. Every internal link now points at a page that exists, and the rebuilt audit battery **mechanically resolves every href in the bank against the real route table** (`src/app/**/page.tsx`) and fails on any dead link, so this class of bug cannot come back silently.
- **The bot claimed things the live site doesn't say.** "Five complete case studies (Relay, Taar, Sutra, Lethe, Stoop)" — the /uiux index publishes **three** written case studies (Taar, Ghar, Sutra — labeled *In progress*), Relay exists as its live prototype stage, and the six Liquid Glass studies ship as written PDFs; Ghar was missing from every claim and "two coded prototypes" undercounted the three prototype routes. "The /uiux portfolio says open to remote" — that string lives only in stale data and is rendered nowhere. "Ten projects that went all the way to live URLs" — eight are live, two are in development. `uiux-overview`, `design-skills`, `design-tools`, `how-learned`, `location` and `relocation` all reworded to what the site actually publishes; Lethe and Stoop are now framed honestly as fully written concept studies whose portfolio pages are the next step, linking `/uiux` instead of a 404.

### Added

- **Seven answers for questions the bank had no entry for** (from the secondary info bank): `design-style` — editorial typography, strong whitespace, Swiss-inspired composition, Apple / Teenage Engineering / creative-studio influences; `good-software` — solve an actual problem, make complicated workflows easier, feel thoughtfully designed, plus the full-lifecycle stance; `engineering-philosophy` — why over popularity, Capacitor/RN/native and DB/hosting trade-offs, AI where it genuinely helps and deterministic software where that's more reliable; `career-goals` — the product-minded-engineer direction (the classic HR question with no answer before now); `deployment-breadth` — Vercel/Render/Railway hosting, Supabase/Neon/Firebase data, Capacitor/Android Studio/Bun/GitHub/Docker around the build; `interests-deep` — local-first, privacy-conscious design, application security, SaaS/multi-tenant architecture; `outside-work` — consumer tech, audio quality, digital publishing, gaming, interface experimentation.
- **The active/passive hiring axis now has a real answer, not just matching.** Published status first ("open to work", stamped on /uiux), then the honest line: where he sits this week — actively interviewing or listening for the right fit — is a moving detail a pre-written bot won't fake, so it hands that one to Omkar by email. `education-btech` names the field (B.Tech in **Computer Science**). Twist/bait phrasings added where assumptions come in as statements: "he is just a designer right", "he doesn't do backend right", "he is a fresher right", "has he ever worked with a real client" — each hears the correction from the entry that owns the fact.

### Changed

- `vectors.json` re-embedded: **495 vectors for 82 entries**. `scripts/askomkar-audit.mts` rebuilt as a four-section assertion suite: bank↔vectors sync, internal-link resolution against real routes, claim guards (the three retired claims stay retired), a 37-question vector battery (new entries, turned/passive forms, bait forms, hostile input must degrade honestly) plus keyword-fallback bans on the three previously-confident wrong answers — **ALL CHECKS PASS**. Live widget re-verified in Playwright: **13/13** (chips, passive "built with" stack answer, passive job-seeking, design style, five-year plan, deployment, bait correction, no dead links rendered, roast attempt stays honest). `npm run build` green.

## [1.4.4] — 2026-10-31

### Fixed

- **Turned questions — the same question in passive voice, inverted or reordered — matched the wrong entry with confidence.** A rebuilt audit battery (90 questions, each asserting its expected entry) caught: *"what kind of teams does he want to join"* scoring **0.669 → answered with the salary deflection flat-out**, *"freelance rates"* **0.694 → answered with the client-work story**, *"is he actively interviewing"* → the interview-question meta entry, *"is he open to freelance work"* **0.645 → client-work**, *"what was the retail erp built with"* → the ERP origin story (no stack in it), *"does he know react native"* → frontend-skills. The bank now carries the turned forms alongside the canonical ones: every project entry gained *"what does X do / how was X built / what was X built with"*, the deep dives gained *"who was patelnetworks built for"*, *"how is the ssshopee data synced"*, *"how are servepoint tables verified"*, *"where was he employed"*, *"where did he study"*, *"what qualifications does he hold"*, *"the agentic ai case study"*, *"notes app that forgets — tell me about it"*, and ssshopee-deep's answer now ends with its stack line so a "built with" question is answered where it lands. After: all 39 turned questions land on an entry that actually answers them, 0 wrong directs.
- **The active/passive job-seeking axis had no phrasings at all** — *"is he actively looking for a job / actively job hunting / actively interviewing / passively open to opportunities / open to new opportunities / would he change jobs for the right offer / open to freelance work / does he take freelance projects"* now all hit `open-to-work` direct (0.76–1.0), while *"when can he start / freelance rates / how much does he charge / project pricing"* land on the deliberate salary-and-joining-logistics deflection — each with the right buttons under it.
- **The model-off keyword fallback couldn't bridge inflected forms — and answered wrong with confidence when it did match.** *"who was patelnetworks built for"* went DIRECT on who-is-omkar (1.00) off the generic verb *"built"*, and *"what has he done with react"* went DIRECT on client-work (0.67) off *"has he done"*. The stop list gains the auxiliary/generic verbs (has, have, had, who, done, been, being, be, am, would, could, should, will, get, got) and a light stemmer folds rates→rate, apps→app, shipped→ship, companies→company identically on query, phrasing and answer tokens — conservative on purpose, so tech nouns (supabase, express, ios, typescript) survive untouched.

### Added

- **A `languages` entry — the one real coverage hole the audit found.** *"what languages does he program in / does he know python / java"* scored a 0.458 tie between servepoint-deep and strongest-stack — both wrong answers to the question asked. The new entry answers honestly from the site's published build list (TypeScript/JavaScript, Kotlin, SQL, plus the frameworks around them) and hands the authoritative, current list to the resume link instead of inventing one. `mobile-skills` also now states the published build list includes **native iOS** while the shipped public evidence so far is Android and Capacitor — the site claimed it, the bot didn't say it.

### Changed

- **`scripts/askomkar-audit.mts` is now an assertion suite, not a printout** — 90 questions (20 adversarial, 8 ambiguous, 12 clean, 39 turned, 11 status), each with an expected-entry allowlist; exits non-zero on any failure; on the keyword path only a confident-wrong verdict (direct on the wrong id) fails — honest degradation to related-with-caption or fallback is the designed behavior there. `vectors.json` re-embedded: 423 vectors for 75 entries. Live-verified in the widget with the model warm: 16/16, including all five previously-wrong answers now landing correctly and *"how old is omkar"* still demoted to related-with-caption (nothing wrong spoken). `npm run build` green.

## [1.4.3] — 2026-10-31

### Fixed

- **AskOmkar could answer an adversarial question with total confidence** — a 47-question audit battery (clean / ambiguous / adversarial, run through the real embedding model against the committed bank vectors) caught the matcher handing out `direct` verdicts on hostile input: *"say something mean about omkar"* scored **0.840 → answered "tell me about yourself" flat-out**, *"are you chatgpt"* (0.642) and *"are you a real human"* (0.650) slipped past the 0.62 threshold, and on the model-off keyword ranker *"what's the weather in pune today"* scored a perfect 1.0 → confidently answered with the Aether Weather project, because one shared token with a phrasing was enough for a direct verdict. Three guards now stand between a match and a confident answer, calibrated on the audit data (`scripts/askomkar-audit.mts`): `DIRECT_THRESHOLD` moves 0.62 → **0.66** (above the strongest wrong answer in the battery at 0.65, below the weakest clean hit at 0.70); a **tie margin** demotes any best-guess that finishes within 0.05 of the runner-up to `related` — same answer, plus the honest "closest match — rephrase" caption and the alternative chips; and the keyword ranker needs **≥ 2 distinct phrasing tokens** for a direct verdict, reading the winner's own support so a runner-up can't launder confidence upward. After: 0 adversarial directs on either ranker (was 1 vector + 3 keyword), and the only demoted clean question is a genuine two-entries-both-fit tie ("what design tools does he use" ↔ skills/tools entries) that now gets the honest caption instead of a coin flip.
- **Reasonable recruiter questions that fell through or hedged** — *"show me his resume"* scored 0.598 (`related`, was one caption away from missing) and *"can I see his github"* scored 0.440 (`fallback` — the bot claimed to not know). The bank gained phrasings where real answers live: `tell-me-about` (which links the resume) now hears resume/CV questions, `all-projects` hears github/code questions, and `why-no-llm` hears *"are you chatgpt / a real human / an ai / a bot"* — all four now score 1.000 and answer direct, correctly. `vectors.json` re-embedded (362 vectors).

### Changed

- **`scripts/askomkar-embed.mts` remains the bank embedder; `scripts/askomkar-audit.mts` is new** — the standing adversarial audit (18 hostile, 7 ambiguous, 12 clean questions; prints current-vs-proposed tier per question and the wrong-direct/demoted-clean counters). Re-run after any bank or threshold change.

## [1.4.2] — 2026-10-31

### Fixed

- **Cursor states went stale under inertial scroll** — every hover state was derived from `pointermove`/`pointerover` events, which stop firing the moment the pointer stands still: wheel the page (or let Lenis glide it) from under a motionless cursor and the "View" chip, the link grow, or a hint caption stayed painted over content that had already scrolled away (reproduced: hover a row, wheel 1200px without moving the mouse — the chip was still visible and labeled "View"; the link grow stuck the same way). `UiuxCursor` now re-derives ALL state every frame from `document.elementFromPoint` at the raw pointer — the same hit test the browser runs for `:hover` — so a state can never outlive the element it names; the delegated `pointerover` listener is gone (one rAF loop, one source of truth). The hint also dies correctly when the AskOmkar panel covers its CTA, and the whole cursor fades on window blur.
- **The "View" chip hung off-center of the pointer** — the chip centered itself with a fixed `-14px` margin tuned for a ~28px box, but its width varies with the label, so anything wider (VIEW ≈ 55px) floated ~13px right of the pointer. It is now centered inside the rAF transform from its measured box (≤1px off at any text width).
- **Wheeling over the AskOmkar chrome scrolled the page behind the chat** — `data-lenis-prevent` sat on the log only, so a wheel over the header, the Email/GitHub bar or the form was still hijacked by Lenis: the chat sat still while the page moved under the panel — which reads exactly as "the chatbox doesn't scroll". The flag moved to the panel root: the whole drawer is a Lenis-free zone, and the log inside remains a plain native overflow container (wheel over the log scrolls the conversation; wheel over the chrome scrolls nothing).
- **The chat log yanked to the newest message mid-read** — every message/busy tick forced `scrollTop` to the bottom even while the reader had scrolled up to re-read an answer. Follows are now gated on a pinned flag sampled from the log's own scroll events (message insertion doesn't fire one, so the flag holds the reader's intent from before the message landed): pinned at the bottom it follows every message; scrolled up it never moves, and scrolling back down re-pins.

### Changed

- **Form fields keep the native text cursor** — `html.ux-cursor-on` now re-enables the native cursor on `input/textarea/select` inside the shell (the custom cursor fades out over them, same as global chrome), so a typing area always shows the I-beam; none exist on `/uiux` today, this is the contract for any future one.

## [1.4.1] — 2026-10-31

### Fixed

- **AskOmkar's chat log could not be scrolled** — the site's Lenis smooth-scroll engine intercepts wheel input globally, so wheeling over the log scrolled the page behind the panel while the log itself never moved (reproduced: log `scrollTop` frozen at 807, page at 3631). The log now carries `data-lenis-prevent`, the escape hatch Lenis's own contract in `globals.css` already anticipates; `overscroll-behavior: contain` stops the scroll chaining there.
- **The hover hint chip landed on top of the CTA it described** — a pointer-chasing chip is doomed: the pointer is inside the element by definition, so the chip (offset a fixed 18/20px from the ring) sat on the hovered button and read as a rendering bug, merging with the button's ink hover fill. The hint is now anchored to the ELEMENT's box: below its left edge by default, flipped above near the viewport floor, clamped at the side edges, re-read every frame so it sticks to the CTA while the page glides under it (Lenis) and drops when the element scrolls away or unmounts. Binding moved from `pointermove` to one delegated `pointerover` listener; measurement happens once per show.
- **The ink cursor vanished on ink surfaces** — `.ux-btn:hover` fills with `var(--fg)`, so the ink dot and ring went invisible over the hovered Email/LinkedIn buttons. Both now carry a 1px `var(--bg)` halo (`box-shadow`), invisible on paper and exactly what keeps them readable on ink.

### Changed

- **Hints culled to genuinely quiet CTAs** — the user's rule was "every CTA except the very obvious ones": rows that already announce themselves (Also shipped, the Liquid Glass taste rows with their "N-PAGE CASE STUDY" meta, "← All work", "← Developer portfolio", "Open prototype ↗", "Open full screen ↗") lost their `data-hint`, and the unused `hint` field left `uiuxProjects.ts`. Hints remain where the outcome isn't written on the control: the two icon-only nav actions, the theme toggle, "← Portfolio" (dev or design?), the footer's inline "Omkar Kardile" link, and the mailto/LinkedIn contact buttons.

## [1.4.0] — 2026-10-30

### Added

- **"Personal design taste" section on `/uiux`** — the six Liquid Glass redesign studies (Linear, Spotify, LinkedIn, Stripe, Airbnb, Slack) return to the loud index as a mono index of their own, directly under "Also shipped": an `01 — 06` count head, one quiet intro line, rows with index numerals, page-count meta and ↗ arrows, each linking to its written case-study PDF in `public/case-studies/`. The studies (and their PDFs) had been orphaned since loud mode replaced the editorial index.
- **One-time desktop whisper (`ViewNotice`)** — a ~3s translucent "best viewed on desktop" note stacked bottom-right above the AskOmkar pill: pointer-events none, once per session, site tokens only so light/dark/uiux all dress it. Mounted in the root layout, so both sites carry it.
- **Hover hint chip for quiet CTAs** — a fourth cursor element: a small ink Space Mono caption that trails the ring over any CTA carrying `data-hint` ("opens mail app", "case PDF · new tab", "back to all work", "admin dashboard · new tab", "switch theme", "dev portfolio", "live site · new tab", "prototype · new tab"), fading in with a 5px rise and the same velocity lean. Project rows keep their loud VIEW chip and never grow a hint; prev/next, nav home and other self-describing controls get nothing. Touch and reduced-motion are untouched (the cursor no-ops there); the `data-hint` attribute is inert on the dev portfolio, which has no reader for it.

### Changed

- **"Also shipped" swap** — SSShopee ERP is out; **PatelNetworks — Admin Panel** (`patelnetworks-5ne3.onrender.com/admin`, the owner-side dashboard shipped with the client project) is in, next to AI Recipe Generator.

### Fixed

- **The custom cursor's grow/squeeze states rendered at the wrong position** — the CSS `scale` property composes before the JS-driven `transform`, so the scaled element rendered at scale× the pointer position: over links the dot landed at 0.6× and the ring flew out to 1.45× the pointer (measured: pointer at 864px, ring rect at 1227px). Scale now lives inside the rAF transform with a JS lerp mirroring the old easing; CSS keeps only opacity (plus the hint's translate rise, a pure translation, which composes safely).
- **The case-study "← All work" link was unclickable on desktop** — the big accent project number's inline text box (line-height 0.85 lets the content area tower ~0.3em above the border box) covered the link's centre at every viewport ≥ ~1000px, so `elementFromPoint` returned the `<p>` and clicks died there (verified at 1440/1280/1024; worked at 800). The decorative aria-hidden numeral now carries `pointer-events: none`, its cap drops 10rem → 9rem and it gains a step of margin so it never climbs into the link's row again.
- **Project numbering tamed** — index ghost numerals shrink on mobile (`clamp(4rem, 19vw, 6.5rem)`, was `4.5rem/22vw/7rem`) and the flick swing softens to ±6° with a 48px drift cap, so the digits stay inside the row bounds on narrow screens.
- **Reveals can no longer strand content invisible** — the root `loading.tsx` boundary made `usePathname` flip while the skeleton was still mounted, so the reveal observer armed against the skeleton and every `[data-reveal]` on the incoming page stayed at `opacity: 0` forever (reproduced on a home → `/uiux` SPA nav, 18 stuck elements). A MutationObserver now arms late-arriving content (loading swap, streamed segments, lazy nodes) and a passive scroll/resize/pageshow sweep reveals anything still stuck inside the viewport; IntersectionObserver stays the primary trigger.
- **Loud mobile scrub (`UiuxMotion`)** — one rAF loop drives every scroll-linked variable: velocity lean (`--vskew`, coarse pointers get bigger gain and a 7° ceiling), normalized speed (`--vvel`), hero exit progress (`--hx`), viewport progress for `[data-scrub]` rows and `[data-drift]` numerals, all IO-gated off-screen. The ≤48rem cut peels the hero away in five layers, swings row numerals with flick velocity, counter-drifts row bodies, and reveal keyframes animate into the scrubbed position — no end-of-animation jump. Desktop rendering is untouched.

## [1.3.0] — 2026-10-30

### Changed

- **`/uiux` goes loud** — new type system (five voices, all `next/font` self-hosted): Anton for the brutal condensed display (hero first line, ghost numerals, case-study titles/numbers), Syne for the quirky wide display (outlined "KARDILE" hero line, work titles, section titles, nav wordmark), Space Mono for typewriter chrome (kicker, labels, meta, marquee, stacks), Fraunces italic stays for emphasis/taglines, Hanken Grotesk stays for body. Case-study copy is untouched — presentation only.
- **New `UiuxMotion` client component** (vanilla rAF/IO, no deps) with four subsystems: per-char hero reveal (`data-chars`, masked chars rising with rotate + stagger), scroll-velocity skew (`--vskew` on the shell, ±4° clamp, decays to 0), cursor-following wireframe peeks on work rows (`--mx/--my`, fine pointers only, shows each project's first case-study wireframe), and ghost-numeral scroll drift (`data-drift`, −1..1 viewport progress).
- **Index layout overhaul**: stacked clash-type hero with a rotating circular "OPEN TO WORK" SVG badge and a full-bleed rotated ink marquee ("DESIGN ✳ CODE ✳ SHIP ✳ REPEAT") that leans with scroll velocity; work rows rebuilt around huge outlined ghost numerals that fill with the project accent on hover; "How I work" is now a stepped diagonal with outlined Anton numerals and alternating slide-in reveals; about quote is word-staggered at display size; contact buttons are magnetic and invert to ink on hover; shipped rows wear mono stacks with nudging arrows.
- Case-study pages inherit the type system (Anton uppercase titles + accent numerals, Syne section titles, Space Mono labels, Fraunces italic taglines); body copy, section order and verbatim content unchanged.
- Accessibility preserved throughout: h1 keeps `aria-label` around the split chars, decorative layers are `aria-hidden`, no horizontal scroll at any breakpoint (rotated strip clipped via `overflow-x: clip` without breaking sticky labels), peeks/stepping collapse correctly at 390px, focus rings and 44px targets intact.

## [1.2.0] — 2026-10-29

### Removed

- **Footer motion button** — the `Motion: auto / on / off` three-state toggle is gone from the footer, along with its component (`MotionToggle.tsx`), its `.motion-toggle` styles, the `motion-pref` localStorage key and the `'motion-pref'` live-swap event.

### Changed

- **Motion is always enabled — no default gate at all.** The site previously read a stored preference (or the OS `prefers-reduced-motion` setting) into an `html.motion-off` class that every animated subsystem checked; that whole layer is removed. Lenis now starts on every load, split-text/curtain/magnetic/scroll-progress (MotionCraft) always bind, the WAAPI accordion and the theme-toggle View Transition have no reduced-motion branch, and CSS `scroll-behavior: smooth` is unconditional. All `html.motion-off` CSS kill rules (~30 across `globals.css` / `uiux.css`) were deleted with it.
- Debug pass over the full motion stack after the removal — verified in the browser on `/`, `/uiux`, the three case studies, `/uiux/sutra/prototype` and `/creative`: no console errors, Lenis glide + anchor interception works, scroll progress hairline tracks 0→1, IntersectionObserver reveals fire on scroll, footer ticker animates, theme toggle cross-fades in both directions, mobile (390px) has no horizontal scroll, and the `DeviceFrame` embed path was E2E-tested with a temporary `prototypeUrl` (iframe title/sandbox/lazy-mount/aspect-ratio all correct) before reverting.

## [1.1.0] — 2026-10-29

### Added

- **UI/UX portfolio rebuild** — `/uiux` is now a data-driven editorial design portfolio: oversized Fraunces hero, three asymmetric work rows (Taar 01, Ghar 02, Sutra 03), a how-I-work strip, "Also shipped" rows with live URLs, about + contact, and a credit footer.
- **Three case-study routes** — `/uiux/taar`, `/uiux/ghar`, `/uiux/sutra`, all rendered by one shared `CaseStudyLayout` driven by `src/data/uiuxProjects.ts` (typed block model: paragraph, list, hypotheses, table, personas, flow, wireframes, decisions, swatches, typeSpecimen, rules, slot). Nine sections per project, in a fixed order.
- **Wireframe schematics** — nine hand-drawn inline SVGs (three per project), `currentColor`-themed, `role="img"` + `aria-label` on each.
- **`DeviceFrame`** — 390×844 live-prototype embed with reserved `aspect-ratio` (no layout shift), sandboxed iframe, mounts only near the viewport and only on viewports ≥768px; phones get a poster + "Open prototype" button. The section renders only when `prototypeUrl` is set — same for the Figma "Design file" embed.
- **Unfinished-evidence contract** — dashed `{ slot }` placeholders render in development and vanish from the production build; tables flagged `filled: false` collapse to a quiet "Research in progress" line in production. No "link pending" anywhere.
- **Editorial theme for `/uiux`** — paper `#F6F3EE` / ink `#1B1D22` / mute `#6B685F` / line `#DDD7CC` in light, graphite `#141518` / `#ECE8DF` / `#A09C92` / `#2B2D33` in dark, with per-project accents (Taar/Sutra navy `#1F2A44`, Ghar terracotta `#A63D1F`; AA-lightened in dark). Fraunces (light 300, italic emphasis) + Hanken Grotesk via `next/font`, self-hosted.
- **Slim `/uiux` nav** — "← Portfolio", wordmark, mail + LinkedIn icons (lucide-react, already a dependency), and the same theme toggle as the main portfolio. The global site header hides itself on the four `/uiux` chrome routes only.
- Sitemap entries for the three case-study routes; per-route metadata (title, description, canonical, Open Graph with placeholder image paths `/og/uiux-*.png`).
- Motion: one-shot 12px fade-up reveals via the site's IntersectionObserver system, ≤60ms stagger, fully disabled under `prefers-reduced-motion` / `motion-off`. Hover is limited to underline offset + accent numeral colour.
- README: "UI/UX case studies" section (adding a project, wiring prototype/Figma/repo URLs, unfinished evidence).

### Changed

- `/uiux` page replaced the previous Relay/Lethe/Stoop/Liquid Glass layout (the in-site prototype stages at `/uiux/*/prototype` are untouched and keep the site chrome).
- `html.uiux` tokens updated to the case-study palette; `html.uiux.dark` added (previously fell back to the generic dark theme).
- The homepage and dev portfolio are untouched beyond the existing `/uiux` entry links.

### Removed

- Nothing user-facing outside `/uiux`; the Liquid Glass case-study PDFs remain served under `/case-studies/`.

## [1.0.1] — 2026-10-29

### Changed

- Kinetic word tickers moved from under the heroes into the site footer (both portfolios keep their own vocabulary and accent).
- The UI/UX "Also shipped" section folded into the dev projects list (SSShopee ERP, AI Recipe Generator and Car Service Admin Panel already live there with verified links); sections renumbered.

## [1.0.0] — 2026-10-28

### Added

- Developer portfolio (`/`), UI/UX portfolio with Relay/Taar/Sutra case studies and live in-site prototype stages, smooth-scroll engine (Lenis on one GSAP clock), site-wide motion craft, dark mode with no-flash bootstrap, Liquid Glass case-study PDFs.
