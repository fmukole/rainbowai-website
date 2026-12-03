# RAINBOWAI website: how to add and change content

All wording lives in `src/data/`. Pages are templates that read those files, so adding something new means adding an entry to a list. You do not need to build new pages. Every data file starts with a comment explaining its fields.

| To add or change… | Edit this file | What happens automatically |
|---|---|---|
| Contact details, WhatsApp number, domain | `src/data/site.js` | Footer, Contact page, WhatsApp buttons, structured data |
| A new **service** | `src/data/services.js` | New page at `/services/<slug>`, menu item, Home card, sitemap entry |
| A new **industry** page | `src/data/industries.js` | New page at `/industries/<slug>`, menu item, sitemap entry |
| A **course or training programme** | `src/data/courses.js` | Appears in the AI Training catalogue (with filters), on tagged industry pages and in the form's course list |
| An **AI tool, product, demo or download** | `src/data/solutions.js` | Appears on `/solutions` (with filters), on Home and on tagged service/industry pages. Buttons for `demoUrl`, `productUrl` or `downloadUrl` appear when set |
| A **client project / case study** | `src/data/caseStudies.js` | Appears on `/insights` and on tagged service and industry pages (nothing shows while the list is empty) |
| An **article, tutorial, guide or resource** | `src/data/insights.js` | New page at `/insights/<slug>`, listed and filterable on `/insights`, shown on tagged pages, added to sitemap |
| **Online learning platform** | `learningPlatformUrl` in `site.js` | "Learn online" appears in the menu and on the Training page. Courses can also get an `onlineUrl` |
| About page, team, credentials | `src/data/about.js` | |
| Enquiry form options and where it sends | `src/data/contact.js` | |
| Privacy policy and terms | `src/data/legal.js` | |
| Home page wording | `src/data/home.js` | |
| **Testimonials** (one row on Home) | `src/data/testimonials.js` | Real, approved quotes only. Placeholders show until you add some (hidden when `showPlaceholders` is false) |
| **AI tools slider** (Home) | `src/data/aiTools.js` | Add or remove tool names; the slider updates automatically |
| Consulting page (/consulting: consulting service + cross-industry framework) | `src/data/consultation.js` and `consultingService` in `src/data/services.js` | Section list for the page’s jump menu is in `src/data/consultationNav.js` |
| Address, map, opening hours | `location`, `address`, `mapQuery`, `hours` in `site.js` | Contact page Google Map, directions link, footer, structured data |

## Menu (mega menu)
Menus with sub-pages open as a mega menu: each page shows an icon, a coloured badge and a one-line description. For services and industries these come from each entry's `icon`, `tone` and `menu` fields, so a new service appears in the menu fully styled. The feature panel text for each menu is in `nav` in `site.js`.

## Colours, icons and design tokens
- **Colours:** all colours and gradients are named in `tailwind.config.js` (navy, charcoal, purple, blue, teal, orange, pink, lavender, sky). Aim for roughly 35% white/light, 30% navy/charcoal, 20% soft tints and 15% vibrant accents.
- **Accent per item:** give any service, industry, solution or consultation item a `tone` of `purple`, `blue`, `teal`, `orange` or `pink` (see `src/lib/tones.js`).
- **Icons:** use a name from `src/components/Icon.jsx` (e.g. `'graduation'`, `'workflow'`, `'shield'`). To add one, import it from lucide-react and add a name to the list.
- **Section backgrounds:** `src/components/Section.jsx` offers white, mist, lavender, sky, aurora (soft gradient), navy, charcoal, night and vibrant (dark gradient).
- **Workspace panels (dark sections):** `src/components/Workspace.jsx` draws the violet-lit console panels (`inbox`, `plan`, `governance`, `monitor`) used in the empty space of dark sections. Page headers without a photo show the `inbox` workspace automatically; pass `background={{ name: ... }}` to PageHero to put a photo behind the blue instead (as on About).
- **Mockups:** `src/components/Mockups.jsx` has illustrative interfaces (`chat`, `dashboard`, `workflow`, `agent`, `document`). Set `mockup` on a solution or service to show one. They are labelled "Illustration" and use sample data.

## Tags connect everything
Courses, solutions, case studies and articles carry `services: [...]` and `industries: [...]` lists of slugs. Tag an item with `'ai-automation-agents'` and it appears on that service page without any other change.

## Interactive demos
Host the demo anywhere (its own subdomain is easiest), then add a solution with `status: 'demo'` and `demoUrl`. A "Try the demo" button appears. Only use `demo` or `live` for things that really exist.

## Photos
Add a line to `scripts/images.mjs` (folder, file name, short name), run `node scripts/images.mjs`, then use the short name as `image` in a data file. Stock photo sources are listed in `photo-sources/CREDITS.md`.

## Before launch
1. Fill in email, phone, WhatsApp, location and the real domain in `site.js`.
2. Set `showPlaceholders: false` in `site.js` to hide the "to be added" boxes.
3. Have the privacy policy and terms (`legal.js`) reviewed and completed.
4. Review the mission, vision and values in `about.js`, and the three sample articles.
5. Deploy to Netlify, then turn on email notifications under Forms.

## Commands
- `npm run dev`: local preview
- `npm run build`: production build into `dist/` (also regenerates sitemap.xml and robots.txt)
- `node scripts/audit.mjs`: checks the build for broken links, missing titles and descriptions, heading order and image alt text
