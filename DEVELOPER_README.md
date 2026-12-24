# Designs by Raj — developer handoff

## Overview
A buildless, responsive, two-page portfolio and inquiry website. It uses the supplied Designs by Raj logo, interior images, design board, visualization, and the original fountain video. The video poster is a frame from the same supplied clip. No stock images, generated substitutes, trackers, CDNs, or paid dependencies have been added.

## Preview and deployment
- Extract the developer ZIP; open `index.html` in a browser, or serve the folder with an ordinary static HTTP server.
- Example: `python3 -m http.server 8000` in the extracted directory; visit http://localhost:8000/.
- Upload the contents (including `assets/` and both HTML pages) to static hosting, or incorporate the HTML sections and CSS into the current website's CMS/theme.
- Preserve relative asset paths, alt text, headings, form labels, and layout breakpoints. If the CMS changes page URLs, update `inquiry.html` links and navigation anchors accordingly.
- The homepage navigation and CTAs link to the separate questionnaire. The Virtual Interior Design GET STARTED link opens `inquiry.html?service=virtual`, which preselects the Virtual interior design service in Step 2. No upload controls or new pricing were added; the designer can request inspiration photos, room photos and measurements after the inquiry.

## File map
- `index.html`: portfolio and minimal editorial text
- `styles.css`: shared responsive typography, color, layout, and media rules
- `main.js`: first-visibility muted video playback; honors reduced-motion preference and allows native pause controls
- `inquiry.html`: five-stage questionnaire, review, and consultation policy
- `inquiry.css`: responsive inquiry layout
- `inquiry.js`: steps, validation, review screen, optional JSON submission
- `inquiry-config.js`: blank, intentionally non-transmitting endpoint setting
- `assets/`: source visuals and original MP4 with descriptive filenames, supplied-logo file, video poster derived from clip, bundled Raleway font and license

## Inquiry form: production integration required
The preview does **not** transmit or persist inquiry information. To enable real inquiries, set `window.DBR_INQUIRY_ENDPOINT` in `inquiry-config.js` to an approved same-origin or HTTPS API URL after implementing and testing the submission endpoint. It receives a POST with `Content-Type: application/json`; repeated checkbox values are represented as arrays, single values as strings. Example field names: Full name, Email address, Phone number, Project location, Project type, Services, Project stage, Spaces, Style, Desired feeling, Inspiration link, Budget, Timeline, Completion milestone, Reason for reaching out, Referral source, Next step, Contact consent. Optional blank fields are omitted. A successful 2xx response completes the form; use non-2xx responses for failures.

Implement server-side input validation, rate limiting/spam protection, secure access, protected storage or delivery to the owner's chosen inbox/CRM, and appropriate privacy consent/retention terms before launch. Configure the owner's approved recipient and retention policy; do not put API keys or email-service credentials in public JavaScript. Test both success and error responses. The consultation policy explains the next steps; it does not schedule, bill, or collect payment. If payment or scheduling is added, use the owner's approved booking/payment provider and business policies.

## Editorial and brand direction
- Warm off-white background (#FAF9F7) and near-black text (#25211E), with the user-supplied bronze/mushroom palette in the photos.
- Raleway is bundled as a locally served thin-looking clean geometric font; if the owner selects Poiret One or another licensed font, replace the font file and CSS font family without altering the logo.
- Image hierarchy: full-width hero, kitchen and bedroom pair, contrasting rich-neutral and soft-neutral dining rooms, styling details, concept board and design visualization, fountain video, virtual interior design service section, inquiry CTA.
- The concept board links to the full-resolution image to preserve legibility. The work-in-progress rendering is labeled as a visualization, not a completed photographed project.
- Source image and video files have not been edited. Responsive crops are applied in CSS. Video poster is an extracted frame.
- Design copy is deliberately brief, with no unsupported project names, clients, testimonials or statistics.

## Consultation wording and questionnaire review
Questionnaire structure is based on historical discussion recovered from the owner's previous chat. Exact answer choices were not recoverable, so draft options were reconstructed for owner review. The previously drafted $350, up-to-90-minute in-person consultation, complimentary 15-minute phone-only discovery call, and payment at booking were retained. The owner explicitly selected 50% credit toward the design fee if hired. The previous suggested wording included a $175 credit with signed agreement and initial retainer within 30 days; confirm that condition and the displayed budget ranges before public launch.

## Testing
- Desktop and narrow-viewport browser previews were visually inspected. Form validation, all five steps, checkbox/radio/select fields, review display and preview completion were exercised with fictitious data.
- Responsive breakpoints stack columns and place homepage hero text below the image on narrow screens; verify iOS Safari and Android Chrome on target devices before publishing.
- Check the real submission endpoint, real email/CRM delivery, payment/booking workflow (if added), page links, keyboard focus, accessibility, privacy copy, performance and browser support in the final hosting environment.
- No existing designsbyraj.com production website was modified. This is a separate preview and transferable source bundle.
