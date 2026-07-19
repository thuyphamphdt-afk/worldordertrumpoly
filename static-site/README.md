# GTM Advisory & Architects — static site (no HubSpot CMS required)

Plain HTML/CSS/JS rebuild of the same 4-page design, for zero-cost hosting.
This replaces the `gtm-advisory-theme/` HubSpot CMS theme, which needs a
paid CMS Hub/Content Hub plan (Starter+ for custom themes, Professional+
for HubDB) that isn't in budget right now. Nothing from that build is
wasted — this reuses the same `theme.css`/`theme.js`/tag-filter JS.

## What's different from the HubSpot version

- Capabilities, Books, Courses, and Reviews are hardcoded directly in the
  HTML (same content as the `hubdb/*.rows.csv` seed data) instead of
  HubDB — editing them means editing the HTML files directly.
- Insights posts are hardcoded cards with `href="#"` "Read →" links
  (same as the original design reference — the mockup never had real
  article pages either), instead of a native HubSpot Blog.
- Booking and the newsletter signup use HubSpot's **free** Meetings and
  Forms tools (confirmed available on the free CRM plan) via their public
  embed snippets — real leads land in your HubSpot CRM, no CMS Hub needed.

## 1. Fill in the two free HubSpot embeds

You need a **free HubSpot account** (the one you already have) — no
upgrade required for either of these:

**Meetings** (`index.html`, `#schedule` section):
1. In HubSpot: Sales/Scheduling > Meetings > Create meeting link.
2. Copy your link's slug (the part after `meetings.hubspot.com/`).
3. In `index.html`, replace `YOUR-MEETING-SLUG` with it.

**Forms** (footer newsletter signup, appears on all 4 pages):
1. In HubSpot: Marketing > Forms > Create form (a single email field is enough).
2. Find your Portal ID (top right of any HubSpot screen, or Settings > Account Setup > Account Defaults) and the form's GUID (Form > Actions > Embed, or the URL when editing the form).
3. In **all 4 HTML files**, replace `YOUR_PORTAL_ID` and `YOUR_NEWSLETTER_FORM_ID` with your real values.

Everything else (portrait photo, book covers, payment links, LinkedIn/X
URLs) is marked with `<!-- TODO -->` comments directly in the HTML, same
placeholders as the original design handoff — nothing invented beyond
what's in the reference files.

## 2. Host it for free with GitHub Pages

1. Push this folder to GitHub (already done if you're reading this from
   the repo).
2. On GitHub: go to the repo > **Settings** > **Pages** (left sidebar).
3. Under "Build and deployment" > Source, choose **Deploy from a branch**.
4. Branch: pick the branch this is on; folder: choose `/static-site` if
   offered, otherwise `/ (root)` after merging this folder to the repo
   root, or move `static-site/*` into its own repo.
5. Save. GitHub gives you a URL like
   `https://thuyphamphdt-afk.github.io/worldordertrumpoly/` (or
   `/static-site/` depending on the folder setting) within a minute or two.
6. Optional: add a custom domain under the same Pages settings screen.

That's it — no server, no monthly bill, and the site updates automatically
every time this folder is pushed to that branch.
