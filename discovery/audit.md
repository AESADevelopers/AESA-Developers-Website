# AESA Developers site audit

Discovery source: `https://aesadeveloper.netlify.app/`, checked 21 Dec 2026. Route status checks returned HTTP 200 for `/`, `/about`, `/services`, `/projects`, `/contact`, `/privacy` and `/terms`. The homepage is server delivered as static HTML and includes metadata, schema.org JSON-LD, a skip link and contact links.

## Findings

### P0 — trust and enquiry paths

- Homepage hero currently leads with “Spaces with purpose. Built with intent.” and its primary action is “Explore our work.” Change the primary action to “Start your project” and keep a clear secondary work link to prioritise qualified enquiries.
- Homepage portfolio cards use three concept SVGs and describe them as portfolio categories. The page does disclose that these are illustrative and not completed AESA work, but the repeated concept art takes the place of evidence. Lead with supplied real site stills where available; label ongoing work accurately and keep concepts in a distinct section.
- Verify the map pin on the Contact page with the owner before presenting directions as authoritative (called out in the supplied brief).

### P1 — navigation and information architecture

- All six homepage service cards link to `/services` without a service fragment. Give each service a stable anchor and use those links from the cards.
- The homepage hero currently places “Explore our work” before “Start your project”; reverse their visual priority.
- Use one global brand name, AESA Developers, and the requested “Design · Build · Elevate” line. Remove competing identity language in page/footer copy.
- Use the reference’s editorial rhythm: large mixed type, restrained dot labels, thin rules, curved image edges, spacious project grid and a wide service image band.

### P1 — accessibility and mobile

- The homepage includes a skip link and labelled navigation/menu controls. Verify focus visibility, keyboard menu operation, contrast, image alternative text, form labels/errors, touch sizes and reduced-motion behaviour at mobile/tablet/desktop widths.
- Test the mobile menu and ensure a call/WhatsApp bar does not cover page content or controls.
- Give content images purposeful alt text. Current brand-artwork alt text and visible captions expose internal editorial notes (“Original AESA brand artwork”, “supplied by the company”) and should be removed from public presentation.

### P1 — content accuracy

- Replace the hero’s generic secondary claims with the supplied plain-spoken line: “Architecture, interiors and construction, from your first idea to work on site.”
- Preserve all six service descriptions and their bullets; make the Façade WhatsApp query correctly URL encoded.
- Keep the contact form’s WhatsApp handoff explicit: visitors must press Send. Include inline validation and a copy-message fallback.
- Do not add unsupported project names, locations, people, credentials, experience, awards, prices or delivery promises.

### P2 — search and performance

- The homepage already has a title, description, Open Graph fields and a GeneralContractor JSON-LD record. Review unique metadata/canonicals across every route; use a real social sharing image rather than the visiting-card asset.
- Replace heavy/unneeded source media with responsive AVIF/WebP derivatives, remove location metadata, and blur faces/number plates unless cleared. Defer below-fold imagery and preserve image dimensions to limit layout shift.
- Audit colour pairs against WCAG AA; the supplied dark copper is intended for small text on light backgrounds.

### P3 — polish

- Use a consistent section label, divider and spacing system. Keep pill actions with a circular arrow and use the serif italic accent once per heading.
- Add restrained GSAP reveals and image scale only where they explain the design-to-built story. Respect reduced motion and avoid scroll hijacking.

## Discovery limits

- The public routes were reachable, but this workspace has no source checkout. Page screenshots at 1440, 768 and 390 px, local asset/video inventory, form interaction testing and a page-by-page media review could not be captured here.
- No reference image or video files were found in the workspace. The supplied portfolio PDF and logo are in the user Downloads folder; this audit uses the attached reference preview and the live HTML.
- The live site’s asset directory does not expose a directory index. Media quality and privacy treatment need review from a source bundle or direct asset inventory.
