# GTM Advisory & Architects — HubSpot CMS theme

Custom-coded HubSpot theme rebuilding the 4-page design handoff
(`design_handoff_hubspot_site/README.md` + `reference/*.dc.html`) in HubL,
CSS and vanilla JS. No drag-and-drop areas — every page is a fixed template
made of custom modules.

## Folder structure

```
gtm-advisory-theme/
  theme.json            Theme manifest
  fields.json            Theme-level settings (accent color, booking mode,
                          HubDB table IDs, page links, social URLs, form GUIDs)
  css/theme.css           All design tokens, layout, components, responsive rules
  js/theme.js             Shared mobile nav toggle
  templates/
    home.html
    capabilities.html
    insights-resources.html
    courses-trainings.html
  modules/
    site-header.module         Global nav (used on every template)
    site-footer.module         Global footer (used on every template)
    hero-banner.module         Home hero incl. inline circuit-diagram SVG
    about-section.module       Home #about
    consultation-booking.module Home #schedule (simple form / meetings embed)
    capability-list.module      Capabilities page rows (HubDB)
    insights-list.module        Insights tag filter + load-more (HubSpot Blog)
    books-list.module           Resources book cards (HubDB)
    courses-list.module         Course cards (HubDB)
    reviews-list.module         Approved-only review cards (HubDB)
  hubdb/
    capabilities.schema.json / .rows.csv
    books.schema.json / .rows.csv
    courses.schema.json / .rows.csv
    reviews.schema.json / .rows.csv
```

## Prerequisites (run locally — this session has no `hs` CLI or portal auth)

```bash
npm install -g @hubspot/cli
hs init                 # creates hubspot.config.yml, authenticates a portal
```

## 1. Create the HubDB tables and seed rows

Run once per table, from the `gtm-advisory-theme/` directory:

```bash
hs hubdb create hubdb/capabilities.schema.json
hs hubdb create hubdb/books.schema.json
hs hubdb create hubdb/courses.schema.json
hs hubdb create hubdb/reviews.schema.json
```

Each `create` prints a numeric table ID. Then import the seed rows (replace
`<tableId>` with the ID printed above for that table):

```bash
hs hubdb import <capabilitiesTableId> hubdb/capabilities.rows.csv
hs hubdb import <booksTableId> hubdb/books.rows.csv
hs hubdb import <coursesTableId> hubdb/courses.rows.csv
hs hubdb import <reviewsTableId> hubdb/reviews.rows.csv
```

After each import, **publish** the table (HubDB tables are draft until
published):

```bash
hs hubdb publish <tableId>
```

## 2. Upload the theme

```bash
hs upload gtm-advisory-theme gtm-advisory-theme
# then, while iterating:
hs watch gtm-advisory-theme gtm-advisory-theme
```

## 3. Create the 4 pages in HubSpot

In HubSpot: Marketing/Content > Website Pages > Create > pick this theme,
then pick each template (`home.html`, `capabilities.html`,
`insights-resources.html`, `courses-trainings.html`) for one page each.
Publish all 4 pages first so their URLs exist.

## 4. Wire theme settings

Design Manager > this theme > **Theme settings** (or Content Settings on
each page, depending on portal setup) — fill in:

| Field | Where it comes from |
|---|---|
| Site navigation pages > Home/Capabilities/Insights/Courses page | Point at the 4 pages created in step 3 |
| Brand > Accent color | Defaults to `#F2B705` per the design tokens; swap to any of the 4 documented options |
| HubDB table IDs (Capabilities/Books/Courses/Reviews) | The 4 table IDs from step 1 |
| Consultation booking > Booking mode | `simple` (default, per your decision) or `widget` |
| Consultation booking > Simple form GUID | GUID of a HubSpot Form (Marketing > Forms) with an email field — see TODOs below |
| Consultation booking > Meetings embed URL | Only needed if you switch Booking mode to `widget` — see TODOs below |
| Footer newsletter form GUID | GUID of a HubSpot Form for the footer email signup |
| Social > LinkedIn / X URLs | Real profile URLs |

## Outstanding TODOs (real content still needed — nothing was invented beyond the reference files)

- **Portrait photo** — `about-section.module` renders a `[ PORTRAIT ]`
  placeholder box until an image is uploaded to its "Portrait photo" field.
- **Book cover art** — `books-list.module` renders the dark
  "GTM ADVISORY PRESS" placeholder cover until `cover_image` is set on each
  HubDB row.
- **Payment links** — per your decision, "Buy the book" and "Enroll"
  buttons point at a `buy_link` / `enroll_link` HubDB column that is empty
  by default (renders as `href="#"`, visually disabled). Paste a HubSpot
  Payments link or Stripe Payment Link per row when ready — no provider is
  wired in yet.
- **Consultation booking backend** — per your decision, `simple` mode is
  the live default. It needs a real HubSpot Form GUID
  (`booking_group.simple_booking_form_id`) pointing at an email-capture
  form wired to a workflow that notifies your team. `widget` mode remains
  available as a toggle and needs a HubSpot Meetings URL
  (`booking_group.meetings_embed_url`) once you enable it.
- **Footer newsletter signup** — needs a HubSpot Form GUID
  (`newsletter_group.newsletter_form_id`).
- **Social URLs** — LinkedIn and X/Twitter footer links are `href="#"`
  until real profile URLs are set in theme fields.
- **Reviews moderation** — the Reviews HubDB table's `approved` column is
  the moderation gate (only `approved=true` rows are queried). There is
  still no public review-submission form; new reviews must be added
  directly in HubDB with `approved` left unchecked until reviewed, exactly
  as flagged in the design handoff.

## Notes on fidelity decisions made during the build

- Colors, spacing, type, breakpoints (nav collapse at 1080px, hero stack at
  860px, small-grid tweak at 560px) and all page copy were reproduced
  directly from `reference/*.dc.html` and the README's design tokens table.
- The hero circuit diagram is static inline SVG (per the handoff's explicit
  instruction that it is decorative/non-editable), driven purely by CSS
  animations — no JS state machine needed.
- Blog "read time" is computed from `post_body` word count rather than
  hardcoded, since Insights now runs on a real HubSpot Blog instead of a
  fixed data array.
- Tag filtering and "load more" on Insights & Resources are still
  client-side only (vanilla JS over server-rendered post cards), matching
  the reference prototype's interaction model.
