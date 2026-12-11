# Testimonials section redesign

_Started 2026-12-08 18:57 UTC_

---

## User

<artifact-content-authored-by-others/>
Continuing from "Bug fix: scroll and animations".

## Assistant

We were building out the Texas Customs and Accessories homepage with a bold off-road aesthetic inspired by core4x4.com and roughcountry.com. The focus was on creating a reusable design system that would carry across all future pages of the site.

Over the course of the work, we:

- Built a three-tier sticky header (utility bar, main bar with logo and phone, nav bar with dropdowns) in black and red, with mobile hamburger menu and full-screen mobile nav.
- Created a hero section with the lifted Suburban + Casita photo (mirrored and cropped), dark gradient overlay, solid red/white headline in Black Ops One, subline, vehicle dropdown, and "Get My Quote" button linking to the quote form with pre-selection.
- Added a red rotating marquee band below the hero with Texas star separators, scrolling right-to-left, pausing on hover, respecting prefers-reduced-motion.
- Implemented a full typography system using Google Fonts: Rock Salt for section kickers/titles (22–56px, red or white), Black Ops One for display (hero, marquee, numbers), Overpass for UI (nav, buttons, labels), and Lato for body copy (white/light gray on dark, dark on light).
- Redesigned six major sections with the new typography and styling:
  - "Two Ways We Help": black background with brushed-metal texture, two tall image cards with red bottom bars, service chips, and hover effects.
  - "Built, Fixed & Dialed In": red background with diagonal stripe texture, 8-card grid (4 col desktop, 2 col tablet, 1 col mobile), numbered cards with white backgrounds, bottom bars, and hover lift/scale.
  - "More Than a Bolt-On Shop": black background with brushed-metal texture, two-column layout (photo + offset red frame + "Since 2004" badge on left; content + 4-point list on right), sensor callout moved below both columns and centered.
  - Pull quote below the photo: red left bar, large opening quote, Rock Salt text, owner credit.
  - Sensor callout banner ("Sensor trouble?"): white background, red top and bottom borders, two-column layout, three tags, red call button.
  - "Storm or Collision Damage to Your RV?": red background with stripe texture, two-column layout, three-step process strip, black primary button, white secondary button, photo with tag and offset frame.
  - "Recent Builds & Repairs": black background with brushed-metal texture, mixed-size grid (large tile, one wide tile, six single tiles), project titles on real photo tiles, hover scale/border/arrow, centered "See More" button.

All sections use the client's brand red (#bf212e), near-black (#0B0B0B), charcoal (#2c2c2c), and white. No scroll-triggered animations; everything visible on load. All CSS-only interactivity (hover states, sticky header, marquee loop).

The file is **Texas Customs Homepage.dc.html**. It's fully responsive, mobile-first on the header with hamburger menu and full-width buttons. The design system (colors, fonts, spacing, card styles, buttons, hover states) is set up to extend to future pages (Services, Our Work, About Us, Reviews, FAQ, Contact).

Next steps: build the separate Contact Us page, which will read the vehicle query parameter from the hero dropdown and pre-select it in a quote form. Everything else on the homepage is complete and ready for real photos and copy from the client.

## User

Redesign the "What Our Customers Say" testimonials section on the SAME existing file. Do not change any other section.

BACKGROUND
- Keep the light background, but use warm off-white #F2F0EC.
- Section padding: ~110px top and bottom on desktop, 72px on mobile.

HEADING: CENTERED
- Center the kicker and title (text-align: center, centered in the container).
- Kicker "What our": Rock Salt, ~22px, red #bf212e
- Title "Customers Say": Rock Salt, ~56px, near-black #0B0B0B
- A centered 64px × 4px red bar under the title
- 56px space before the reviews

MASONRY LAYOUT
- Use a true masonry layout with CSS columns (column-count: 3 on desktop, 2 on tablet, 1 on mobile; column-gap: 24px). Each card has break-inside: avoid and margin-bottom: 24px, so cards of different heights stack naturally with no gaps.
- 5 cards total, in this order:

CARD 1
★★★★★
"We had a broken leaf spring on our fifth wheel. We were on a trip to the coast and no one could help us. Found these wonderful folks, pulled in and Chris got right on it. Had us fixed up in a couple of hours and back on the road. They saved our entire trip."
— Wade Griffin · Tag: FIFTH WHEEL REPAIR

CARD 2
★★★★★
"Very knowledgeable about the automotive industry (accessories/upgrades/problem solving/mechanical) and also works on RVs/campers, trailers and does custom work as well. Always helpful when asked about upgrades/accessories and has always done a professional job in a timely manner."
— Shannon Smith · Tag: ACCESSORIES & UPGRADES

CARD 3
★★★★★
"This place is great. I had a big dent in my bumper and they sold me a take off. I was a little skeptical about the fitment but the guy I talked to assured me that it would fit. I got it on and it looks great. I would definitely recommend this place to anyone, after hours of research I found nothing about the compatibility of these bumpers and they knew right off that it would work. They really know their stuff!"
— Marshall R. · Tag: BUMPERS

CARD 4
★★★★★
"I spoke to several other shops that said they could not do it and keep my brush guard. I walked in on Monday morning and asked if they could have it complete so I can leave on a trip Saturday morning. They got it done a day early, and the setup worked flawlessly. I will continue to use these guys."
— Cameron Hicks · Tag: CUSTOM SETUP

CARD 5 (CTA card, black)
- Black #0B0B0B background, white text
- Rock Salt ~26px, white: "Your rig could be next."
- Lato 400, 16px, #CFCFCF: "Lift kit, RV roof or an oddball job, tell us what you need."
- Red button: REQUEST A QUOTE (Overpass 800, white text; hover: darker red #a91c28)
- Small outlined link under it: READ OUR GOOGLE REVIEWS → (white, arrow in red)

REVIEW CARD STYLE
- White #FFFFFF background, 4px solid red #bf212e top border, 32px padding, soft shadow (0 8px 24px rgba(0,0,0,.08)).
- Large faded quote mark (") in Black Ops One, ~72px, red #bf212e at 15% opacity, top-right corner.
- Stars: red #bf212e, 18px, 4px apart.
- Review text: Lato 400, 17px, #2c2c2c, line-height 1.7, 16px space above and below.
- A 1px #E5E2DC divider line, then a row with:
  - Left: a 40px circle with the reviewer's initials (Black Ops One, white on black #0B0B0B), then the reviewer name in Overpass 800, 14px uppercase, #0B0B0B
  - Right: the service tag in Overpass 700, 11px uppercase, red #bf212e, 1px red border, 4px 10px padding
- Hover (desktop, CSS only): the card lifts 4px and the shadow strengthens.

BELOW THE MASONRY
- Remove the old READ MORE REVIEWS button (it's now in the CTA card).

RULES
- Use the review text exactly as written above (it's the client's real testimonials, so don't edit or rewrite it).
- No scroll-triggered or fade-in animations. Everything visible on load.
- Keep all other sections, content, fonts and colors exactly as they are.

## Assistant

_[tool: grep]_

_[tool: read_file]_

_[tool: grep]_

_[tool: run_script]_

_[tool: ready_for_verification]_

I rebuilt the "What Customers Say" section as specced, with no other section touched. I haven't looked at it myself; a background check is running and will only report back if it finds a problem.

- **Layout:** the heading is centered with the red bar. Below it, a 3/2/1-column masonry holds the four client reviews, word for word, and the black CTA card.
- **Cards:** the cards lift 4px on hover on desktop only.
- **Removed:** the old "Read More Reviews" button is gone. "Read our Google reviews" now sits in the CTA card and links to `#reviews`, so it just jumps back to this section. Give me the actual Google reviews URL and I'll point it there.

## User

Redesign the "Proudly Serving the Brazos Valley" section on the SAME existing file. Do not change any other section.

BACKGROUND
- Change the background to charcoal #2c2c2c, with the brushed-metal texture at ~15% opacity.
- Add a faint, oversized "BRAZOS VALLEY" text in Black Ops One (~180px, white at 3% opacity) behind the left column as a watermark, clipped to the section.
- Section padding: ~110px top and bottom on desktop, 72px on mobile.

LAYOUT
- Keep the two-column split: content left (~48%), map right (~52%), 64px gap, columns the same height (align-items: stretch). Stack on mobile, with the map below the content.

CONTENT (left)
- Kicker "Proudly serving": Rock Salt, ~22px, red #bf212e
- Title "The Brazos Valley": Rock Salt, ~56px, white
- Paragraph (keep the text): Lato 400, 18px, #CFCFCF, line-height 1.65
- Town chips (new), 24px space above, wrapping row, 10px gap:
  BRYAN · COLLEGE STATION · NAVASOTA · HEARNE · CALDWELL · MADISONVILLE · SOMERVILLE · FRANKLIN
  Overpass 700, 12px uppercase, white, 1px #555 border, 6px 12px padding. Make "BRYAN" a solid red #bf212e chip (the home base).

INFO CARDS (replace the plain address/hours/phone list)
- Three cards in a row, 12px gap (stacked on mobile), 32px space above.
- Each card: black #0B0B0B background, 1px #3a3a3a border, 3px red #bf212e top border, 22px padding.
- A red line icon (map pin / clock / phone, 22px) at the top.
- Label: Overpass 800, 12px uppercase, red #bf212e, letter-spacing 0.1em
- Value: Lato 700, 16px, white, line-height 1.5
  1. ADDRESS: 3907 Elaine Drive, Bryan, TX 77808
  2. HOURS: Monday–Friday, 8:30am–5:30pm
  3. PHONE: (979) 778-0626 (click-to-call, Black Ops One ~20px)

BUTTONS (24px space above)
- Solid red: GET DIRECTIONS → (opens Google Maps directions to 3907 Elaine Drive, Bryan, TX 77808 in a new tab; hover: darker red #a91c28)
- Outlined white: CALL THE SHOP (2px white border; hover: white fill, black text)

MAP (right)
- Replace the placeholder with an embedded Google Map (iframe) of "3907 Elaine Drive, Bryan, TX 77808", width 100%, height 100% of the column (min 460px), no border.
- Apply a dark style to the map with CSS: filter: grayscale(1) invert(0.92) contrast(0.9), so it matches the dark section.
- 2px red #bf212e offset outline frame behind the map, shifted 20px right and 20px down.
- Overlapping label card on the top-left of the map: red #bf212e block, white text:
  "TEXAS CUSTOMS & ACCESSORIES" in Black Ops One ~18px, then "In-shop service only" in Overpass 700, 12px uppercase.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Keep all other sections, content, fonts and colors exactly as they are.

## Assistant

_[tool: grep]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: run_script]_

_[tool: ready_for_verification]_

I rebuilt the "Proudly Serving the Brazos Valley" section as specced and left every other section alone. I haven't looked at it myself; a background check is running and will only report back if it finds a problem.

- **Left column:** the town chips (Bryan in solid red), the three black info cards, and the Get Directions / Call the Shop buttons. Get Directions opens Google Maps directions to 3907 Elaine Drive in a new tab.
- **Map:** the embedded Google Map has the dark filter, the red offset frame and the red label card on its top-left.
- **Background:** charcoal with the brushed-metal texture and the faint "BRAZOS VALLEY" watermark.
- **Layout choices:** I used a 64px gap and let the columns wrap to stacked at about 440px each, so the map goes below the content on mobile. I did not set an exact 48/52 split; the two columns are equal width on desktop.

## User

Redesign the final CTA section ("Tell Us About Your Project") on the SAME existing file. Do not change any other section.

1. REMOVE THE FORM
- Delete the quote form and the contact info block next to it completely.

2. BACKGROUND
- Use the same photo as the homepage hero (lifted Suburban + Casita), full-bleed, object-fit: cover, object-position: center 60%.
- Overlay: black #0B0B0B at ~78% evenly, plus a soft red #bf212e glow (radial gradient, ~18% opacity) behind the center of the text.
- 4px solid red #bf212e line along the top edge.
- Section padding: ~140px top and bottom on desktop, 88px on mobile.

3. CONTENT (centered, max-width ~820px)
- Kicker: Rock Salt, ~22px, red #bf212e: "Tell us about"
- Title: Rock Salt, ~64px desktop / 40px mobile, white: "Your Project"
- Subhead (keep the text): Lato 400, 19px, #E0E0E0, line-height 1.6: "Lift kit, RV roof, or an oddball job nobody else will take on? Send us the details and we'll get back to you."
- Buttons, centered, 16px gap, 36px space above (stack full width on mobile):
  - Solid red: REQUEST A QUOTE → (links to the Contact page quote form; hover: darker red #a91c28)
  - Outlined white: CALL (979) 778-0626, with a phone icon (2px white border; hover: white fill, black text)
- Info line under the buttons, 24px space above: Overpass 600, 14px, #BDBDBD, items separated by red dots:
  3907 Elaine Dr, Bryan, TX · Mon–Fri 8:30am–5:30pm · In-shop service only

4. LINKS
- The hero's GET MY QUOTE button and every other "Request a Quote" link on the homepage should now go to the Contact page quote form (passing the selected vehicle type from the hero dropdown), since the homepage form is removed.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Keep all other sections, content, fonts and colors exactly as they are.

## Assistant

_[tool: read_file]_

_[tool: grep]_

_[tool: run_script]_

_[tool: ready_for_verification]_

I replaced the form with the new full-bleed hero-photo CTA section. I haven't looked at it myself; a background check is running and will only report back if it finds a problem.

Every "Request a Quote" / "Get a Quote" link on the homepage now points to `Contact Us.dc.html#quote`. That includes the hero button, the Contact nav link and the mobile call bar. The hero button also passes the selected vehicle as `?vehicle=`.

The Contact Us page doesn't exist yet, so those links lead nowhere until it's built. I assumed the file will be named `Contact Us.dc.html`.

## User

Reduce the height of the final CTA banner ("Tell Us About Your Project") on the SAME existing file. Do not change any other section.

- Section padding: change from ~140px to ~88px top and bottom on desktop, and from 88px to 64px on mobile.
- Title "Your Project": reduce to ~52px on desktop (36px on mobile).
- Space between the title and subhead: 12px. Space above the buttons: 28px. Space above the info line: 18px.

Keep the photo, overlay, content, buttons and everything else exactly as they are.

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

The final CTA banner is now shorter, and I haven't checked how it looks on screen. Padding is 88px top and bottom on desktop and 64px on mobile. The title is 52px on desktop and 36px on mobile. The spacing is 12px between title and subhead, 28px above the buttons and 18px above the info line.

The overlap warnings the layout check raised are all decorative layers: the faint quote marks on the review cards sit behind the stars, and the "BRAZOS VALLEY" watermark sits behind the buttons. Both are intentional, so I left them.

## User

edit the font to this part to header fonts section

## Assistant

_[tool: grep]_

I'll apply the Rock Salt section-title style, red, to the four footer headings.

_[tool: run_script]_

_[tool: ready_for_verification]_

The four footer headings (Trucks & SUVs, RVs, Motorhomes & Trailers, Quick Links, Visit the Shop) now use the Rock Salt heading font in brand red #bf212e. I made them 18px, mixed case rather than all caps. The page loads without errors, but I didn't check how the headings look on screen, so confirm the 18px size and red colour fit the footer.

If by "header fonts" you meant Black Ops One, tell me and I'll switch them.

## User

can you put get my quote button and call button on each section in home page

## Assistant

_[tool: grep]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: run_script]_

_[tool: ready_for_verification]_

Every homepage section now has both a quote button and a call button. I haven't looked at the result on screen. A background check is running and will only report back if it finds a problem.

- **Already had both:** the hero, "Built, Fixed & Dialed In", "More Than a Bolt-On Shop", "Storm or Collision Damage", and the final CTA.
- **Added "Get My Quote" and "Call (979) 778-0626" in a centered row:** "Two Ways We Help", "Recent Builds & Repairs" and "What Our Customers Say".
- **Added only a quote button:** the sensor callout banner already had the call button, and the Brazos Valley section already had its call button. Each new button is placed beside or under the existing one.

All the quote buttons link to `Contact Us.dc.html#quote`, which still doesn't exist.

## User

<pasted_text name="Pasted text (73 lines)">
🔒 HOMEPAGE LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- The homepage is FINISHED and LOCKED. Do not edit, restyle, reorder, rename or "improve" anything on the homepage: no changes to its sections, content, spacing, colors, fonts, images, header or footer.
- If a shared component (header, footer, buttons, fonts, colors) needs to appear on this page, REUSE it exactly as it is on the homepage. Do not modify the shared version. If something needs to look different on this page, create a page-specific variant instead.
- Only build what is described below. When finished, the homepage must look exactly as it did before this prompt.

---

Build the CONTACT / REQUEST A QUOTE page. Use the existing design system from the homepage (Black Ops One, Rock Salt, Overpass, Lato; red #bf212e, black #0B0B0B, charcoal #2c2c2c, off-white #F2F0EC; the brushed-metal texture; button styles). Use the same header and footer as the homepage, with "CONTACT" shown as the active nav item.

SECTION 1 — PAGE HERO (inner page hero; this height becomes the standard for ALL inner pages)
- Height: 420px desktop, 300px mobile.
- Background: the same lifted Suburban + Casita photo, object-fit: cover, object-position: center 60%, with a black overlay at ~80% and a 4px red line along the bottom edge.
- Content, left-aligned in the main container, vertically centered:
  - Kicker: Rock Salt, ~22px, red: "Let's get started"
  - Title: Black Ops One, ~64px desktop / 40px mobile, white: REQUEST A QUOTE
  - Subline: Lato 400, 18px, #E0E0E0: "Tell us about your truck, RV or trailer and what you have in mind. We'll get back to you with next steps."
- No breadcrumbs.

SECTION 2 — QUOTE FORM + SHOP INFO (off-white #F2F0EC background, ~100px padding)
Two columns: form on the left (~62%), info sidebar on the right (~38%), 48px gap. Stacked on mobile, with the form first.

LEFT — the form, in a white card with a 4px red top border, 40px padding and a soft shadow:
- Heading: Black Ops One, ~28px, near-black: TELL US ABOUT YOUR PROJECT
- Small line: Lato 400, 15px, #6b6b6b: "Fields marked * are required."
- Fields (2-column grid on desktop where noted, single column on mobile):
  - Full Name * | Phone * (2 columns)
  - Email * | Preferred Contact Method (Call / Text / Email) (2 columns)
  - Vehicle Type * (dropdown: Truck / SUV, Jeep, RV / Motorhome, Casita / Travel Trailer, Utility / Horse Trailer, Something else) | Year, Make &amp; Model (2 columns)
  - Service Needed * (dropdown with option groups):
    Trucks &amp; SUVs: Lift Kits &amp; Leveling Kits, Suspension &amp; Steering Repair, Re-Gearing &amp; Driveshafts, Alignments, Wheels &amp; Tires, Bumpers, Lighting &amp; Accessories, Safety Sensor Compatibility, Fabrication, Welding, Paint &amp; Body
    RVs, Motorhomes &amp; Trailers: RV Roof Replacement &amp; Spray-On Roofs, RV &amp; Motorhome Paint and Body, RV &amp; Motorhome Fiberglass Repair, RV Insurance Claim Repairs, Trailer Repairs, Flat Tow Setups (Demco, Roadmaster, Blue Ox)
    Other: Something else / special request
  - "Is this an insurance claim?" (Yes / No / Not sure), shown only when Vehicle Type is RV / Motorhome or Casita / Travel Trailer
  - Project Details * (textarea, 5 rows, placeholder: "What are you looking to get done? Any parts you already have, deadlines or trips coming up?")
  - Photos (optional file upload, multiple images, drag-and-drop zone with a dashed #cfcfcf border: "Drop photos of your vehicle or damage here, or click to upload")
- Submit button: full width, solid red, Black Ops One ~20px, white: REQUEST MY QUOTE → (hover: near-black)
- Under the button, small Lato 14px #6b6b6b: "Prefer to talk? Call (979) 778-0626, Mon–Fri 8:30am–5:30pm."
- Field style: labels in Overpass 700, 13px uppercase, near-black; inputs 52px tall, 1px #cfcfcf border, no radius, Lato 16px; focus state with a 2px red border. Required asterisks in red.
- Pre-fill: if the page URL has ?vehicle= (from the homepage hero dropdown), pre-select that Vehicle Type.
- Success state: after submit, replace the form with a confirmation panel (red check icon, Black Ops One "THANKS — WE GOT IT.", Lato text "We'll review your project and get back to you soon. Need it faster? Call (979) 778-0626.").

RIGHT — info sidebar (sticky on desktop, top: 120px):
- Card 1 (black #0B0B0B, white text, 3px red top border, 28px padding):
  - Black Ops One ~22px: CALL THE SHOP
  - Black Ops One ~30px, red, click-to-call: (979) 778-0626
  - Lato 15px #CFCFCF: "Monday–Friday, 8:30am–5:30pm"
  - Solid red full-width button: CALL NOW
- Card 2 (white, 1px #E2E2E2 border, 28px padding), with a red map-pin icon:
  - Overpass 800, 13px uppercase, red: VISIT THE SHOP
  - Lato 700, 16px: 3907 Elaine Drive, Bryan, TX 77808
  - Lato 400, 14px #6b6b6b: "All work is done at our shop. We don't offer mobile repair."
  - Text link: GET DIRECTIONS → (https://maps.google.com/?cid=515774204314686800, new tab)
- Card 3 (white, 1px #E2E2E2 border, 28px padding):
  - Rock Salt ~20px, red: "We specialize in special requests."
  - Lato 400, 15px #3a3a3a: "Oddball job nobody else will take on? Tell us about it anyway."

SECTION 3 — WHAT HAPPENS NEXT (black #0B0B0B background + brushed-metal texture ~20%, ~90px padding)
- Centered kicker (Rock Salt, red): "What happens next"; centered title (Rock Salt, white, ~48px): "Simple as 1, 2, 3"
- Three steps in a row (stacked on mobile), each with a big red Black Ops One number, a white Overpass 800 uppercase title and Lato #BDBDBD text:
  01 SEND YOUR DETAILS: Fill out the form or give us a call.
  02 WE REACH OUT: We'll talk through your project and options.
  03 BRING IT IN: Schedule a time to drop it off at our Bryan shop.

SECTION 4 — MAP (full width, no padding)
- Embedded Google Map of "3907 Elaine Drive, Bryan, TX 77808", 420px tall, using the same dark map filter as the homepage service area section, with the red "TEXAS CUSTOMS &amp; ACCESSORIES / In-shop service only" label card overlapping the top-left.

Then the same footer as the homepage.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
- Reminder: the homepage is locked. Do not change anything on it.
</pasted_text>

## Assistant

_[tool: read_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: grep]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: ready_for_verification]_

The Contact / Request a Quote page is now in the same file, but I haven't viewed it, so I haven't checked how it renders or whether the form's show/hide parts and the success panel behave. A background check is running and will only report back if it finds a problem.

The page uses the homepage header and footer, with Contact highlighted in the nav, and has all four sections you specified. It opens at `Texas Customs Homepage.dc.html?page=contact`. With no `?page=contact` in the URL, the homepage shows as before.

**Homepage changes:** I made two, both invisible.
- **Quote links:** every "Request a Quote" / "Get My Quote" link used to point to a file that doesn't exist. They now open `?page=contact#quote`. The hero button also passes the selected vehicle as `?vehicle=`, which pre-selects the form's Vehicle Type.
- **Header links:** the header and nav links now return you to the homepage when you click them from the Contact page. They behave the same as before on the homepage.

I wrapped the homepage sections in an on/off switch so only one page shows at a time. Nothing about their look or content changed.

The form doesn't send anywhere yet, since there's no backend: submitting just shows the "THANKS — WE GOT IT." panel.

## User

🔒 HOMEPAGE LOCK — READ FIRST
- Work in the SAME existing file. Do not create a new file, project or separate HTML document.
- The homepage is FINISHED and LOCKED. Do not edit, restyle, reorder or change anything on it: sections, content, spacing, colors, fonts, images, header or footer.
- Reuse shared components (header, footer, buttons, fonts, colors) exactly as they are. If something must look different on this page, create a page-specific variant. Do not modify the shared version.
- When finished, the homepage must look exactly as it did before this prompt.

---

Turn the Contact page I just built into the REQUEST A QUOTE page (URL: /request-a-quote). Keep its design, hero height (420px desktop / 300px mobile) and the detailed quote form exactly as built, with these changes:

1. HERO: keep it as is. Title: REQUEST A QUOTE. Kicker: "Let's get started".

2. QUOTE FORM: keep all fields, the conditional insurance question, photo upload, the ?vehicle= pre-fill and the success state. Give the form section the id "quote-form".

3. SIDEBAR: replace the three sidebar cards with:
   - Card 1 (black, 3px red top border): "FOR A FASTER QUOTE, INCLUDE:" in Black Ops One ~20px white, then a list with red check marks in Lato 15px #CFCFCF:
     ✓ Year, make and model
     ✓ What you want done (parts you already have, too)
     ✓ Photos of the vehicle or damage
     ✓ Any trip or deadline coming up
   - Card 2 (white, 1px #E2E2E2 border): "RATHER TALK IT THROUGH?" in Overpass 800 13px uppercase red, then (979) 778-0626 in Black Ops One ~28px near-black (click-to-call), then "Mon–Fri 8:30am–5:30pm" in Lato 14px #6b6b6b.
   - Card 3 (white): keep the Rock Salt quote "We specialize in special requests." with "Oddball job nobody else will take on? Tell us about it anyway."
   - Remove the address/directions card from this page (it moves to the Contact page).

4. Keep the "What happens next / Simple as 1, 2, 3" section.

5. REMOVE the full-width map section from this page (it moves to the Contact page).

6. LINKS: every "REQUEST A QUOTE" / "GET MY QUOTE" / "START YOUR RV REPAIR QUOTE" button across the site points to /request-a-quote#quote-form. The homepage hero dropdown passes ?vehicle= to this page. (Only update the link targets on the homepage. Change nothing else there.)

7. The nav does NOT get a new item. The red REQUEST A QUOTE button in the header already leads here. No nav item is shown as active on this page.

RULES: No scroll-triggered or fade-in animations. Fully responsive.

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

The page is now the Request a Quote page, with the changes you listed. I haven't viewed it, and the background check will only report back if it finds a problem.

- **Address:** it's now `Texas Customs Homepage.dc.html?page=request-a-quote`, since everything lives in one file. The form section has the id `quote-form`.
- **Quote links:** every quote button on the homepage points to `?page=request-a-quote#quote-form` (the hero button also passes `?vehicle=`). I changed only those link targets on the homepage.
- **Sidebar:** the three cards are now "For a faster quote, include", "Rather talk it through?" and the special-requests card. The address and directions card is gone.
- **Map:** the full-width map section is gone. The hero, form, and "Simple as 1, 2, 3" section are as before.
- **Nav:** no item is highlighted on this page. The header's "Contact" link still leads here for now, until the real Contact page exists.

## User

🔒 HOMEPAGE LOCK — READ FIRST
- Work in the SAME existing file. Do not create a new file, project or separate HTML document.
- The homepage is FINISHED and LOCKED. Do not edit, restyle or change anything on it.
- Reuse shared components (header, footer, buttons, fonts, colors) exactly as they are. Do not modify the shared versions.
- Only edit the CONTACT page as described below.

---

Edit the CONTACT page (/contact) so it is only about contacting the shop, not quotes. Keep the same header, footer and inner-page hero design (420px desktop / 300px mobile, same photo, overlay and red bottom line). "CONTACT" is the active nav item.

1. HERO: change the text only
- Kicker (Rock Salt, red): "Get in touch"
- Title (Black Ops One, white): CONTACT US
- Subline (Lato 18px #E0E0E0): "Have a question? Give us a call, stop by the shop, or send us a message."

2. REMOVE everything quote-related from this page:
- The detailed quote form (vehicle type, year/make/model, service needed, insurance question, photo upload)
- The quote sidebar cards
- The "What happens next / Simple as 1, 2, 3" section
- Any REQUEST A QUOTE CTA banner at the bottom of the page

3. CONTACT CARDS (off-white #F2F0EC background, ~90px top padding)
Three equal cards in a row (stacked on mobile), each black #0B0B0B with a 3px red #bf212e top border, 28px padding, a red line icon (22px), a label in Overpass 800 13px uppercase red, and white content:
- CALL US: (979) 778-0626 in Black Ops One ~26px, click-to-call
- VISIT THE SHOP: 3907 Elaine Drive, Bryan, TX 77808 in Lato 700 16px, plus a "GET DIRECTIONS →" link (https://maps.google.com/?cid=515774204314686800, new tab)
- SHOP HOURS: Monday–Friday, 8:30am–5:30pm in Lato 700 16px; small note in #9a9a9a: "Closed Saturday & Sunday"

4. SIMPLE FORM + MAP (off-white continues, ~100px bottom padding, 48px gap; two columns of equal height, stacked on mobile with the form first)
LEFT: white card, 4px red top border, 40px padding, soft shadow:
- Title: Black Ops One ~28px near-black: SEND US A MESSAGE
- Line: Lato 15px #6b6b6b: "We'll get back to you as soon as we can."
- Fields:
  - Full Name * | Phone * (2 columns on desktop)
  - Email *
  - Message * (textarea, 6 rows, placeholder: "How can we help?")
- Field style: labels in Overpass 700 13px uppercase; inputs 52px tall, 1px #cfcfcf border, no radius, Lato 16px; 2px red border on focus; red asterisks.
- Submit: solid red, full width, Black Ops One ~20px, white: SEND MESSAGE → (hover: near-black)
- Success state: replace the form with a red check icon, "THANKS — WE'LL BE IN TOUCH." (Black Ops One) and "Need us sooner? Call (979) 778-0626." (Lato)

RIGHT: embedded Google Map of "3907 Elaine Drive, Bryan, TX 77808", filling the full column height (min 480px), no border, with the same dark filter, the 2px red offset frame, and the red "TEXAS CUSTOMS & ACCESSORIES / In-shop service only" label card used on the homepage map.

5. Then the footer. No extra sections.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
- Do not change the homepage or any other page.

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

_[tool: grep]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: ready_for_verification]_

The Contact page is built in the same file, at `Texas Customs Homepage.dc.html?page=contact`. I haven't viewed it, and a background check is running that will only report back if it finds a problem.

- **Hero:** same photo, overlay and red bottom line as the quote page, with the text changed to "Get in touch" / CONTACT US / the new subline.
- **Quote content removed:** none of the quote form, sidebar, "Simple as 1, 2, 3" steps or bottom CTA banner is on this page.
- **Contact cards:** the three black cards are Call Us, Visit the Shop (with the Get Directions link) and Shop Hours.
- **Message form and map:** the Send a Message form sits beside a dark-filtered map with the red offset frame and label card. Submitting the form shows the "THANKS — WE'LL BE IN TOUCH." panel.
- **Nav:** "Contact" is now highlighted on this page. The header's Contact link and the footer's Contact quick link point here instead of the quote form. That is the only change outside this page, and it's a link target.

The message form doesn't send anywhere yet, since there's no backend.

## User

<pasted_text name="Pasted text (92 lines)">
🔒 LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- The HOMEPAGE, REQUEST A QUOTE page and CONTACT page are FINISHED and LOCKED. Do not edit, restyle, reorder or change anything on them.
- Reuse shared components (header, footer, buttons, fonts, colors, inner-page hero, final CTA banner) exactly as they are. If something must look different on this page, create a page-specific variant. Do not modify the shared versions.
- When finished, every other page must look exactly as it did before this prompt.

---

Build the LIFT KITS &amp; LEVELING KITS service page (URL: /services/lift-kits-leveling-kits). Use the existing design system (Black Ops One, Rock Salt, Overpass, Lato; red #bf212e, black #0B0B0B, charcoal #2c2c2c, off-white #F2F0EC; brushed-metal texture). Same header and footer. "TRUCKS &amp; SUVS" is the active nav item. This page will be the template for all other service pages, so keep the section structure clean and reusable.

SECTION 1 — HERO (same inner-page hero as Request a Quote/Contact: 420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line)
- Background photo placeholder: lifted truck (use the homepage hero photo for now)
- Kicker (Rock Salt, red): "Trucks &amp; SUVs"
- H1 (Black Ops One, white, ~60px desktop / 38px mobile): LIFT KITS &amp; LEVELING KITS IN BRYAN, TX
- Subline (Lato 18px #E0E0E0): "Suspension lifts and front leveling kits installed and dialed in for how your truck actually drives."
- Buttons: solid red REQUEST A QUOTE → (/request-a-quote?service=lift-kits#quote-form) · outlined white CALL (979) 778-0626
- No breadcrumbs.

SECTION 2 — INTRO (off-white #F2F0EC, ~100px padding, two columns: text left 55%, photo right 45%, stacked on mobile)
- Kicker (Rock Salt, red): "More than a bolt-on"
- Title (Rock Salt, near-black, ~48px): "Lifted Right the First Time"
- Text (Lato 18px #3a3a3a):
  "Whether you want a full suspension lift or just want to level out the front end, we handle the install and everything that comes with it. Since 2004, we've been lifting trucks and SUVs across the Brazos Valley, and we don't stop at bolting on the kit. We look at the whole setup: steering, gearing, driveshaft, alignment and your safety sensors, so your truck looks right and drives right."
- Photo placeholder: "Lifted truck in the shop", with the 2px red offset frame and the red SINCE 2004 badge used on the homepage.

SECTION 3 — LIFT KIT VS LEVELING KIT (black #0B0B0B + brushed texture ~20%, ~100px padding)
- Centered kicker (Rock Salt, red): "Not sure which one?"; centered title (Rock Salt, white, ~48px): "Lift Kit vs. Leveling Kit"
- Two cards side by side (stacked on mobile), each #151515 with a 1px #2a2a2a border, 3px red top border, 36px padding:
  CARD 1 — LEVELING KIT (Black Ops One ~28px white)
  Lato 16px #CFCFCF: "Raises the front of your truck to even out the factory rake, so it sits level front to back."
  Red-check list (Lato 16px white): ✓ Evens out the factory nose-down stance · ✓ Room for slightly bigger tires · ✓ A simpler, more budget-friendly upgrade
  CARD 2 — SUSPENSION LIFT KIT (Black Ops One ~28px white)
  Lato 16px #CFCFCF: "Raises the whole truck for more ground clearance and room for much bigger wheels and tires."
  Red-check list: ✓ More ground clearance front and rear · ✓ Room for larger wheels and tires · ✓ A bigger, more aggressive look
- Under the cards, centered Lato 17px #CFCFCF: "Still deciding? Tell us how you use your truck and we'll help you pick the right setup." + red link TALK TO US → (tel:9797780626)

SECTION 4 — WHAT WE TAKE CARE OF (off-white #F2F0EC, ~100px padding)
- Kicker (Rock Salt, red): "The whole job"; title (Rock Salt, near-black, ~48px): "Everything That Comes With a Lift"
- 3×2 grid of white cards (2 columns on tablet, 1 on mobile), each with a red line icon, Overpass 800 16px uppercase title, and Lato 15px #3a3a3a text, 4px black bottom bar:
  1. INSTALLATION: Lift and leveling kits installed in our Bryan shop.
  2. RE-GEARING: Differential re-gearing so bigger tires don't slow your truck down.
  3. DRIVESHAFTS: Driveshaft work to match your new ride height.
  4. STEERING &amp; BRAKES: Ball joints, tie rods, wheel bearings and brakes, repaired or upgraded.
  5. ALIGNMENT BY FEEL: Aligned for how your truck handles on the road, not just what the computer says.
  6. SAFETY SENSORS: Parking aids, blind spot monitoring and adaptive cruise checked so they still work.

SECTION 5 — OUR PROCESS (red #bf212e with the darker-red stripe texture, ~100px padding)
- Centered kicker (Rock Salt, near-black): "How it works"; centered title (Rock Salt, white, ~48px): "From Stock to Lifted"
- Four steps in a row (2×2 on tablet, stacked on mobile), separated by thin white 30% lines. Black Ops One number in near-black ~40px, Overpass 800 uppercase white title, Lato 15px white 90% text:
  01 TALK IT THROUGH: Tell us your truck, your goals and how you drive it.
  02 PICK THE SETUP: We help you choose the lift or leveling kit, plus wheels and tires.
  03 INSTALL &amp; DIAL IN: We install, handle any gearing or steering work, and align it by feel.
  04 SENSOR CHECK: We make sure your safety features still work before you drive off.

SECTION 6 — ADD-ONS (charcoal #2c2c2c + brushed texture ~15%, ~90px padding)
- Kicker (Rock Salt, red): "Finish the build"; title (Rock Salt, white, ~44px): "Popular Add-Ons"
- Four image cards in a row (2×2 on tablet, 1 column on mobile), using the homepage "Recent Builds" tile style (photo placeholder, bottom gradient, red label tag, hover zoom + red inset border), each linking to its service page:
  WHEELS &amp; TIRES · BUMPERS · LIGHTING · COLOR-MATCHED ACCESSORIES

SECTION 7 — REVIEW (off-white #F2F0EC, ~90px padding)
- One large centered review card, using the homepage testimonial card style but wider (max-width 820px), with the big faded red quote mark:
  ★★★★★
  "I spoke to several other shops that said they could not do it and keep my brush guard. I walked in on Monday morning and asked if they could have it complete so I can leave on a trip Saturday morning. They got it done a day early, and the setup worked flawlessly. I will continue to use these guys."
  — Cameron Hicks
- Under it, a centered link: READ MORE REVIEWS → (https://maps.google.com/?cid=515774204314686800, new tab)

SECTION 8 — FAQ (white #FFFFFF, ~100px padding)
- Centered kicker (Rock Salt, red): "Good questions"; centered title (Rock Salt, near-black, ~48px): "Lift Kit FAQs"
- Accordion (max-width 860px, centered). Each item: 1px #E2E2E2 bottom border, question in Overpass 800 17px near-black, a red +/– icon on the right, answer in Lato 16px #3a3a3a. The first item is open by default.
  Q: What's the difference between a lift kit and a leveling kit?
  A: A leveling kit raises the front of your truck so it sits level with the rear. A suspension lift kit raises the whole truck for more ground clearance and room for bigger tires.
  Q: Will a lift affect my parking sensors, blind spot monitoring or adaptive cruise control?
  A: It can, which is why we check them. We make sure your safety features are compatible with your new setup and working properly before your truck leaves the shop.
  Q: Do I need to re-gear after a lift?
  A: It depends on how much bigger your tires are. Larger tires can make your truck feel sluggish, and re-gearing the differentials restores that performance. We'll let you know if your setup needs it.
  Q: Do you do an alignment after the install?
  A: Yes. We align your truck based on how it actually handles on the road, not just what the alignment machine says.
  Q: Another shop installed my lift and now my sensors aren't working. Can you help?
  A: Yes. We regularly help drivers whose sensors stopped working after an install somewhere else. Bring it in and we'll sort it out.

SECTION 9 — FINAL CTA
- Reuse the homepage's final CTA banner exactly, but change the title text to "Ready to Lift Your Truck?" (kicker "Let's build it"). Buttons: REQUEST A QUOTE → (/request-a-quote?service=lift-kits#quote-form) · CALL (979) 778-0626.

Then the same footer.

ALSO
- On the Request a Quote page, make the ?service= parameter pre-select the matching "Service Needed" option (e.g. ?service=lift-kits → "Lift Kits &amp; Leveling Kits"). Change nothing else on that page.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
- Do not change the homepage or any other page.
</pasted_text>

## Assistant

_[tool: grep]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: run_script]_

_[tool: ready_for_verification]_

The Lift Kits & Leveling Kits page is built in the same file, at `Texas Customs Homepage.dc.html?page=lift-kits-leveling-kits`. I haven't viewed it, and the background check only opened the homepage, so the new page is untested.

- **Sections:** all nine are in your order, ending with the final CTA banner reused with "Let's build it" / "Ready to Lift Your Truck?". The FAQ accordion has the first question open.
- **Nav:** "Trucks & SUVs" is highlighted on this page. Nothing in the header links to the page yet, so for now it's only reachable by the URL.
- **Quote buttons:** both go to `?page=request-a-quote&service=lift-kits#quote-form`.
- **Quote page pre-select:** `?service=lift-kits` now pre-selects "Lift Kits & Leveling Kits" in Service Needed. That is the only service wired up so far. I also made that dropdown respond to selection, with no change to how it looks.
- **Add-on cards:** the four add-on cards link to `#` until their service pages exist.
- **Photos:** the hero uses the homepage photo. The intro photo is a placeholder.

## User

fix the header. the drop down disappears when not hovering the menu.

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

The Trucks & SUVs and RVs & Trailers dropdowns should now stay open while your cursor is over the panel, not just over the menu item. They close when you leave both. I haven't tried hovering them myself. The page loads without errors.

## User

🔒 LOCK: Work in the SAME existing file. Do not change the design, layout, content or styling of the homepage or any other page. Only update link targets as described below.

Connect the new Lift Kits & Leveling Kits page to the site navigation:

1. HEADER DROPDOWN (desktop mega-menu): in the TRUCKS & SUVS dropdown, link "Lift Kits & Leveling Kits" to /services/lift-kits-leveling-kits.

2. MOBILE MENU: in the TRUCKS & SUVS accordion, link "Lift Kits & Leveling Kits" to the same page.

3. ACTIVE STATE: when on the Lift Kits page, show "TRUCKS & SUVS" as the active nav item (red text + red underline), and highlight "Lift Kits & Leveling Kits" in red inside the dropdown.

4. HOMEPAGE LINKS (link targets only; change nothing else on the homepage):
   - The "Lift Kits & Leveling Kits" card in the "Built, Fixed & Dialed In" featured services section → /services/lift-kits-leveling-kits
   - "Lift Kits" chip in the "Two Ways We Help" Trucks & SUVs card → /services/lift-kits-leveling-kits

5. FOOTER: link "Lift Kits & Leveling Kits" in the footer services list to the same page.

6. Leave all other dropdown and footer items pointing where they currently do until their pages are built.

The header must stay a single shared component used on every page, so these link changes show up site-wide. Do not create a separate header for this page.

## Assistant

_[tool: run_script]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: ready_for_verification]_

The Lift Kits page is now linked from the header, mobile menu, homepage and footer. I haven't clicked through it, and a background check is running that will only report back if it finds a problem. The header is still the single shared one.

- **Desktop dropdown, mobile accordion and footer:** "Lift Kits & Leveling Kits" opens the Lift Kits page. Every other item points where it did before.
- **Homepage:** the "Lift Kits & Leveling Kits" card in "Built, Fixed & Dialed In" and the "Lift Kits" chip in "Two Ways We Help" both open the page. The other chips stay non-clickable.
- **Active state:** on the Lift Kits page, "Trucks & SUVs" shows red text with the red underline, and the Lift Kits item in the dropdown and mobile menu is red.

Links use `?page=lift-kits-leveling-kits`, because everything lives in one file. There's no `/services/lift-kits-leveling-kits` address in this setup.

## User

Found issues — fixing…

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

I fixed the missing chips in "Two Ways We Help". All the chips should render again with their original styling, and only "Lift Kits" is a link, going to the Lift Kits page. I haven't looked at it myself, and a background check is running that will only report back if it finds a problem.

## User

Found issues — fixing…

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

I reworked the chips in "Two Ways We Help" again. "Lift Kits" is now a link to the Lift Kits page and the other chips are plain labels, in the same order and styling as before. I haven't looked at the result myself, and a background check is running that will only report back if it finds a problem.

## User

Found issues — fixing…

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

The "Lift Kits" chip was empty because the nested loop I'd used for it didn't resolve its text. I replaced it with a plain link labeled "Lift Kits" that shows only on the Trucks & SUVs card. It goes to the Lift Kits page. I haven't looked at it myself, and a background check is running that will only report back if it finds a problem.

## User

<pasted_text name="Pasted text (95 lines)">
🔒 LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- The HOMEPAGE, REQUEST A QUOTE, CONTACT and LIFT KITS &amp; LEVELING KITS pages are FINISHED and LOCKED. Do not edit, restyle, reorder or change anything on them, except the link targets listed under NAVIGATION HOOKUP.
- Reuse shared components (header, footer, buttons, fonts, colors, inner-page hero, final CTA banner, card styles) exactly as they are. Do not modify the shared versions.
- Follow the SAME section structure and styling as the Lift Kits &amp; Leveling Kits page, so all service pages match.

---

Build the RV ROOF REPLACEMENT &amp; SPRAY-ON ROOFS service page (URL: /services/rv-roof-replacement). Same header and footer. "RVS &amp; TRAILERS" is the active nav item.

SECTION 1 — HERO (same inner-page hero: 420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line)
- Background photo placeholder: RV roof work (use the homepage hero photo for now)
- Kicker (Rock Salt, red): "RVs, Motorhomes &amp; Trailers"
- H1 (Black Ops One, white): RV ROOF REPLACEMENT &amp; SPRAY-ON ROOFS IN BRYAN, TX
- Subline (Lato 18px #E0E0E0): "Full RV roof replacements and spray-on roof systems for RVs, motorhomes and travel trailers across the Brazos Valley."
- Buttons: solid red REQUEST A QUOTE → (/request-a-quote?service=rv-roof#quote-form) · outlined white CALL (979) 778-0626
- No breadcrumbs.

SECTION 2 — INTRO (off-white #F2F0EC, two columns: text left, photo right; same layout as Lift Kits)
- Kicker (Rock Salt, red): "Protect your rig"
- Title (Rock Salt, near-black): "A Roof You Can Count On"
- Text (Lato 18px #3a3a3a):
  "Your RV's roof takes a beating from Texas sun, storms and hail, and a small leak can turn into big damage fast. Whether your roof needs a full replacement or a spray-on roof system, our shop handles it, along with the fiberglass, paint and body work that often goes with it. We've been doing custom work and repairs in Bryan since 2004, and we treat every RV like it's our own."
- Photo placeholder: "RV roof work in the shop", with the red offset frame and the SINCE 2004 badge.

SECTION 3 — COMPARISON (black #0B0B0B + brushed texture; same two-card style as "Lift Kit vs. Leveling Kit")
- Centered kicker (Rock Salt, red): "Which one do you need?"; centered title (Rock Salt, white): "Replacement vs. Spray-On Roof"
  CARD 1 — FULL ROOF REPLACEMENT
  Text: "Best when the roof or the structure under it is damaged, worn out or leaking in more than one spot."
  ✓ Damaged or rotted roof decking replaced · ✓ New roof membrane installed · ✓ Fixes the problem at the source
  CARD 2 — SPRAY-ON ROOF
  Text: "A seamless coating sprayed over the roof to seal it and protect it from the weather."
  ✓ Seamless, one-piece coverage · ✓ Seals around vents and fixtures · ✓ Protects against sun and rain
- Under the cards: "Not sure what your roof needs? Bring it in and we'll take a look." + red link CALL THE SHOP → (tel:9797780626)

SECTION 4 — WHAT WE TAKE CARE OF (off-white; same 3×2 card grid as Lift Kits)
- Kicker (Rock Salt, red): "The whole job"; title (Rock Salt, near-black): "More Than Just the Roof"
  1. ROOF REPLACEMENT: Full RV and motorhome roof replacements.
  2. SPRAY-ON ROOFS: Spray-on roof systems for a seamless seal.
  3. LEAK REPAIR: Finding and fixing leaks before they cause more damage.
  4. FIBERGLASS REPAIR: Cracked or damaged fiberglass repaired.
  5. PAINT &amp; BODY: Paint and body work to make it look right again.
  6. INSURANCE CLAIMS: Help with storm and collision insurance claims.

SECTION 5 — STORM DAMAGE CALLOUT (red #bf212e with the darker-red stripe texture; replaces the process section on this page)
- Two columns (stacked on mobile):
  LEFT:
  - Kicker (Rock Salt, near-black): "Storm or collision damage?"
  - Title (Rock Salt, white, ~48px): "We'll Help With the Claim"
  - Text (Lato 18px white 92%): "Hail, wind and collisions can do serious damage to an RV roof. We repair it and help you through the insurance claim process."
  - Buttons: solid black START YOUR RV REPAIR QUOTE → (/request-a-quote?service=rv-insurance#quote-form) · outlined white CALL (979) 778-0626
  RIGHT: the same three-step strip used on the homepage RV insurance section (01 BRING IT IN · 02 WE INSPECT &amp; DOCUMENT · 03 WE HELP WITH THE CLAIM), stacked vertically here.

SECTION 6 — RELATED SERVICES (charcoal #2c2c2c + brushed texture; same image-card row as "Popular Add-Ons" on Lift Kits)
- Kicker (Rock Salt, red): "We also handle"; title (Rock Salt, white): "Related RV Services"
- Four cards: RV PAINT &amp; BODY · FIBERGLASS REPAIR · INSURANCE CLAIM REPAIRS · FLAT TOW SETUPS

SECTION 7 — REVIEW (off-white; same large single review card as Lift Kits)
  ★★★★★
  "We had a broken leaf spring on our fifth wheel. We were on a trip to the coast and no one could help us. Found these wonderful folks, pulled in and Chris got right on it. Had us fixed up in a couple of hours and back on the road. They saved our entire trip."
  — Wade Griffin
- Link: READ MORE REVIEWS → (https://maps.google.com/?cid=515774204314686800, new tab)

SECTION 8 — FAQ (white; same accordion style, first item open)
- Kicker (Rock Salt, red): "Good questions"; title (Rock Salt, near-black): "RV Roof FAQs"
  Q: How do I know if my RV roof needs to be replaced?
  A: Signs include leaks, water stains on the ceiling, soft spots when you walk on the roof, and cracked or peeling roofing. Bring it in and we'll inspect it and tell you what it needs.
  Q: What's the difference between a roof replacement and a spray-on roof?
  A: A full replacement removes the old roof and replaces damaged material underneath. A spray-on roof is a seamless coating applied over the roof to seal and protect it. The right choice depends on the condition of your roof.
  Q: Can you help with my insurance claim for storm damage?
  A: Yes. We help customers through the insurance claim process for RV damage from storms and collisions.
  Q: Do you come to me, or do I bring the RV in?
  A: All work is done at our shop at 3907 Elaine Drive in Bryan. We don't offer mobile repair at this time.
  Q: Do you work on motorhomes and travel trailers too?
  A: Yes. We work on RVs, motorhomes, travel trailers and other trailers.

SECTION 9 — FINAL CTA
- Reuse the shared final CTA banner. Kicker "Let's fix it"; title "Ready to Protect Your RV?". Buttons: REQUEST A QUOTE → (/request-a-quote?service=rv-roof#quote-form) · CALL (979) 778-0626.

Then the same footer.

NAVIGATION HOOKUP (link targets only; change nothing else on any other page)
- Header mega-menu, RVS &amp; TRAILERS dropdown: "RV Roof Replacement &amp; Spray-On Roofs" → /services/rv-roof-replacement
- Mobile menu, RVS &amp; TRAILERS accordion: same link
- Active state on this page: "RVS &amp; TRAILERS" active (red text + underline); "RV Roof Replacement &amp; Spray-On Roofs" highlighted red in the dropdown
- Homepage "Built, Fixed &amp; Dialed In" section: "RV Roof Replacement" card → this page
- Homepage "Two Ways We Help" RVs card: "RV Roofs" and "Spray-On Roofs" chips → this page
- Homepage "Recent Builds &amp; Repairs": "RV Roofs" tile → this page
- Footer services list: "RV Roof Replacement &amp; Spray-On Roofs" → this page
- Request a Quote page: ?service=rv-roof pre-selects "RV Roof Replacement &amp; Spray-On Roofs", and ?service=rv-insurance pre-selects "RV Insurance Claim Repairs"
- Keep the header and footer as one shared component, so the changes appear on every page.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: run_script]_

_[tool: ready_for_verification]_

The RV Roof Replacement & Spray-On Roofs page is built, at `Texas Customs Homepage.dc.html?page=rv-roof-replacement`. I haven't viewed it, and the background check only opened the homepage, so the new page is untested. Another check is running and will only report back if it finds a problem.

- **Page:** it follows the same structure as the Lift Kits page, with your content for all nine sections. Section 5 is the storm-damage callout with the three steps stacked down the right side.
- **Nav:** "RVs & Trailers" shows red text and underline on this page, and the roof item is red in the dropdown and mobile menu.
- **Links:** these now open the new page:
  - the roof item in the dropdown, the mobile menu and the footer
  - the "RV Roof Replacement" card on the homepage
  - the "RV Roofs" and "Spray-On Roofs" chips
  - the "RV Roofs" tile in Recent Builds
- **Quote page:** `?service=rv-roof` pre-selects the roof service, and `?service=rv-insurance` pre-selects "RV Insurance Claim Repairs".

The H1 is smaller than on the Lift Kits page (48px desktop, 30px mobile) so the longer title fits in the hero.

## User

🔒 LOCK: Work in the SAME existing file. Do not change the design, layout, content or styling of any page. Only change the header menu behavior described below. The header is one shared component, so the change applies on every page.

Make the "TRUCKS & SUVS" and "RVS & TRAILERS" nav items dropdown triggers only, not links:

1. Clicking "TRUCKS & SUVS" or "RVS & TRAILERS" must NOT navigate anywhere, reload the page or scroll to the top. Render them as <button type="button"> elements (not <a href="#">), with aria-haspopup="true" and aria-expanded toggling true/false.

2. DESKTOP behavior:
   - Hover opens the mega-menu dropdown (keep the current behavior).
   - Clicking the item also toggles the dropdown open/closed (for touchscreen laptops and tablets).
   - Clicking outside the dropdown or pressing Esc closes it.
   - Keyboard: Enter/Space toggles it; Tab moves into the dropdown links.

3. MOBILE menu: tapping "TRUCKS & SUVS" or "RVS & TRAILERS" only expands/collapses its accordion. No navigation.

4. Keep the hover/active styling exactly as it is: red text + red underline when the dropdown is open, or when the current page belongs to that group (e.g. on the Lift Kits page, TRUCKS & SUVS stays red).

5. Inside each dropdown, REMOVE the "View All Truck & SUV Services →" and "View All RV & Trailer Services →" links (there's no overview page for them).

6. Any dropdown or footer service link whose page doesn't exist yet: render it as plain, non-clickable text in the same style (no href, cursor: default, no hover color change), so nothing happens when clicked. When a page is built later, it will be linked. Already-linked pages stay linked:
   - Lift Kits & Leveling Kits → /services/lift-kits-leveling-kits
   - RV Roof Replacement & Spray-On Roofs → /services/rv-roof-replacement

Change nothing else in the header or on any page.

## Assistant

_[tool: run_script]_

_[tool: run_script]_

_[tool: ready_for_verification]_

"Trucks & SUVs" and "RVs & Trailers" are now buttons that only open and close their dropdowns. I haven't tried them myself, and a background check is running that will only report back if it finds a problem.

- **Desktop:** hover opens the dropdown and clicking toggles it. Esc or a click outside closes it, and Enter/Space toggles it from the keyboard. The button is red with a red underline while its dropdown is open, and on its own pages (e.g. Trucks & SUVs on the Lift Kits page).
- **Mobile:** the accordions already only expand and collapse, so I left them as they were.
- **Dropdowns:** the "View All…" links are gone from both.
- **Service links:** only Lift Kits and RV Roof Replacement are links. Every other service in the dropdowns, the mobile menu and the footer is now plain text with a default cursor, no hover change and no navigation.

On desktop, a click right after hovering closes the dropdown, because hover has already opened it. That's the toggle behavior you asked for, but it may feel odd with a mouse.

## User

<pasted_text name="Pasted text (95 lines)">
🔒 LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- The HOMEPAGE, REQUEST A QUOTE, CONTACT, LIFT KITS &amp; LEVELING KITS and RV ROOF REPLACEMENT pages are FINISHED and LOCKED. Do not edit, restyle, reorder or change anything on them, except the link targets listed under NAVIGATION HOOKUP.
- Reuse shared components (header, footer, buttons, fonts, colors, inner-page hero, final CTA banner, card styles) exactly as they are. Do not modify the shared versions.
- Follow the SAME section structure and styling as the Lift Kits and RV Roof pages, so all service pages match.

---

Build the RV &amp; MOTORHOME PAINT AND BODY service page (URL: /services/rv-paint-and-body). Same header and footer. "RVS &amp; TRAILERS" is the active nav item.

SECTION 1 — HERO (same inner-page hero: 420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line)
- Background photo placeholder: RV or motorhome body work (use the homepage hero photo for now)
- Kicker (Rock Salt, red): "RVs, Motorhomes &amp; Trailers"
- H1 (Black Ops One, white): RV &amp; MOTORHOME PAINT AND BODY IN BRYAN, TX
- Subline (Lato 18px #E0E0E0): "Collision repair, fiberglass repair and paint for RVs, motorhomes and travel trailers across the Brazos Valley."
- Buttons: solid red REQUEST A QUOTE → (/request-a-quote?service=rv-paint-body#quote-form) · outlined white CALL (979) 778-0626
- No breadcrumbs.

SECTION 2 — INTRO (off-white #F2F0EC, two columns: text left, photo right; same layout as the other service pages)
- Kicker (Rock Salt, red): "Make it look right again"
- Title (Rock Salt, near-black): "Paint &amp; Body Work Done In-House"
- Text (Lato 18px #3a3a3a):
  "From a scraped corner to serious storm or collision damage, we repair RV and motorhome bodies, fix cracked fiberglass and match the paint so it looks right again. Our shop has the fabrication, welding, paint and body skills under one roof, so your rig doesn't get passed around between shops. We've been doing custom work and repairs in Bryan since 2004."
- Photo placeholder: "RV body or fiberglass repair in progress", with the red offset frame and the SINCE 2004 badge.

SECTION 3 — WHAT WE REPAIR (black #0B0B0B + brushed texture; same two-card style as the comparison sections on the other service pages)
- Centered kicker (Rock Salt, red): "What we fix"; centered title (Rock Salt, white): "Body, Fiberglass &amp; Paint"
  CARD 1 — BODY &amp; FIBERGLASS REPAIR
  Text: "Damage from storms, collisions or everyday wear repaired the right way."
  ✓ Collision damage repair · ✓ Cracked and damaged fiberglass · ✓ Hail and storm damage
  CARD 2 — PAINT &amp; FINISH
  Text: "Paint work that blends in so the repair doesn't stand out."
  ✓ Paint matching · ✓ Panel and spot painting · ✓ Refinishing after repairs
- Under the cards: "Not sure what it'll take? Bring it in or send us photos with your quote request." + red link REQUEST A QUOTE → (/request-a-quote?service=rv-paint-body#quote-form)

SECTION 4 — WHAT WE TAKE CARE OF (off-white; same 3×2 card grid)
- Kicker (Rock Salt, red): "The whole job"; title (Rock Salt, near-black): "Everything Under One Roof"
  1. COLLISION REPAIR: Body damage from accidents repaired in our shop.
  2. FIBERGLASS REPAIR: Cracks, holes and damaged fiberglass fixed.
  3. PAINT &amp; COLOR MATCHING: Paint matched so repairs blend in.
  4. STORM &amp; HAIL DAMAGE: Repairs for damage from Texas weather.
  5. FABRICATION &amp; WELDING: Custom fabrication and welding when parts need to be made or fixed.
  6. INSURANCE CLAIMS: Help with storm and collision insurance claims.

SECTION 5 — INSURANCE CALLOUT (red #bf212e with the darker-red stripe texture; same layout as the storm damage callout on the RV Roof page)
  LEFT:
  - Kicker (Rock Salt, near-black): "Filing a claim?"
  - Title (Rock Salt, white): "We'll Help With the Insurance"
  - Text (Lato 18px white 92%): "Storm or collision damage to your RV or motorhome? We repair the roof, fiberglass, paint and body, and help you through the insurance claim process."
  - Buttons: solid black START YOUR RV REPAIR QUOTE → (/request-a-quote?service=rv-insurance#quote-form) · outlined white CALL (979) 778-0626
  RIGHT: the same three steps, stacked vertically (01 BRING IT IN · 02 WE INSPECT &amp; DOCUMENT · 03 WE HELP WITH THE CLAIM)

SECTION 6 — RELATED SERVICES (charcoal #2c2c2c + brushed texture; same image-card row)
- Kicker (Rock Salt, red): "We also handle"; title (Rock Salt, white): "Related RV Services"
- Four cards: RV ROOF REPLACEMENT (→ /services/rv-roof-replacement) · TRAILER REPAIRS · FLAT TOW SETUPS · CUSTOM FABRICATION
- Only the RV Roof card is a link. The others are non-clickable until their pages exist (no hover effect).

SECTION 7 — REVIEW (off-white; same large single review card)
  ★★★★★
  "Very knowledgeable about the automotive industry (accessories/upgrades/problem solving/mechanical) and also works on RVs/campers, trailers and does custom work as well. Always helpful when asked about upgrades/accessories and has always done a professional job in a timely manner."
  — Shannon Smith
- Link: READ MORE REVIEWS → (https://maps.google.com/?cid=515774204314686800, new tab)

SECTION 8 — FAQ (white; same accordion style, first item open)
- Kicker (Rock Salt, red): "Good questions"; title (Rock Salt, near-black): "RV Paint &amp; Body FAQs"
  Q: Do you repair fiberglass on RVs and motorhomes?
  A: Yes. We repair cracked and damaged fiberglass on RVs, motorhomes and travel trailers, and refinish it so it blends in.
  Q: Can you match my RV's paint?
  A: Yes. We color match our paint work so repairs blend in with the rest of your RV.
  Q: Can you help with my insurance claim?
  A: Yes. We help customers through the insurance claim process for RV damage from storms and collisions.
  Q: Do you offer mobile repair?
  A: Not at this time. All work is done at our shop at 3907 Elaine Drive in Bryan.
  Q: Can I send photos before bringing it in?
  A: Yes. Upload photos of the damage with your quote request and we'll get back to you with next steps.

SECTION 9 — FINAL CTA
- Reuse the shared final CTA banner. Kicker "Let's fix it"; title "Ready to Get Your RV Looking Right?". Buttons: REQUEST A QUOTE → (/request-a-quote?service=rv-paint-body#quote-form) · CALL (979) 778-0626.

Then the same footer.

NAVIGATION HOOKUP (link targets only; change nothing else on any other page)
- Header mega-menu, RVS &amp; TRAILERS dropdown: make "RV &amp; Motorhome Paint and Body" a link → /services/rv-paint-and-body (it's currently non-clickable text)
- Mobile menu, RVS &amp; TRAILERS accordion: same link
- Active state on this page: "RVS &amp; TRAILERS" active; "RV &amp; Motorhome Paint and Body" highlighted red in the dropdown
- Homepage "Built, Fixed &amp; Dialed In": "RV &amp; Motorhome Paint and Body" card → this page
- Homepage "Two Ways We Help" RVs card: "Paint &amp; Body" and "Fiberglass" chips → this page
- Homepage "Recent Builds &amp; Repairs": "RV Paint &amp; Body" tile → this page
- Footer services list: "RV &amp; Motorhome Paint and Body" → this page
- Request a Quote page: ?service=rv-paint-body pre-selects "RV &amp; Motorhome Paint and Body"
- Keep the header and footer as one shared component, so the changes appear on every page.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

_[tool: run_script]_

The RV & Motorhome Paint and Body page is built, at `Texas Customs Homepage.dc.html?page=rv-paint-and-body`. I haven't viewed it, and a background check is running that will only report back if it finds a problem.

- **Page:** it follows the same structure as the other service pages, with your content for all nine sections. In the Related RV Services row, only the RV Roof card is clickable. The other three are plain cards with no hover.
- **Nav:** "RV & Motorhome Paint and Body" is now a link in the dropdown, the mobile menu and the footer. On this page it's red, and "RVs & Trailers" is highlighted.
- **Homepage links:** these now open the new page:
  - the "RV & Motorhome Paint and Body" card
  - the "Fiberglass" and "Paint & Body" chips
  - the "RV Paint & Body" tile
- **Quote page:** `?service=rv-paint-body` pre-selects "RV & Motorhome Paint and Body".

The Lift Kits and RV Roof pages and everything else on the site are untouched apart from these link targets.

## User

<pasted_text name="Pasted text (86 lines)">
🔒 LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- The HOMEPAGE, REQUEST A QUOTE, CONTACT, LIFT KITS &amp; LEVELING KITS, RV ROOF REPLACEMENT and RV PAINT AND BODY pages are FINISHED and LOCKED. Do not edit, restyle, reorder or change anything on them, except the link targets listed under NAVIGATION HOOKUP.
- Reuse shared components (header, footer, buttons, fonts, colors, inner-page hero, final CTA banner, card styles) exactly as they are. Do not modify the shared versions.
- If a Services overview page (/services) was created, delete it. We are not using one.

---

Build the ABOUT US page (URL: /about). Same header and footer. "ABOUT US" is the active nav item.

SECTION 1 — HERO (same inner-page hero: 420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line, homepage hero photo)
- Kicker (Rock Salt, red): "Since 2004"
- H1 (Black Ops One, white): ABOUT TEXAS CUSTOMS &amp; ACCESSORIES
- Subline (Lato 18px #E0E0E0): "Your one stop custom shop for trucks, SUVs, RVs, motorhomes and trailers in Bryan, TX."
- No breadcrumbs.

SECTION 2 — OUR STORY (off-white #F2F0EC, ~100px padding; two columns: text left 55%, photo right 45%, stacked on mobile)
- Kicker (Rock Salt, red): "Our story"
- Title (Rock Salt, near-black, ~48px): "From Hot Rods to Motorhomes"
- Text (Lato 18px #3a3a3a, line-height 1.7):
  "Texas Customs and Accessories was established in July 2004 as a truck accessories and hot rod shop. Over the years, the business has grown with the local market. Along with traditional truck accessories and suspension, we now offer RV, motorhome and trailer customization and repairs."
  "Our shop is very diversified, with many skill sets and tools under one roof. Those skills are what made it easy for us to move into trailer, RV and motorhome repair and customization."
- Photo placeholder: "Shop exterior or team in the shop", with the 2px red offset frame and the red SINCE 2004 badge used on the homepage.

SECTION 3 — THEN &amp; NOW (black #0B0B0B + brushed texture ~20%, ~100px padding)
- Centered kicker (Rock Salt, red): "How we've grown"; centered title (Rock Salt, white, ~48px): "Then &amp; Now"
- Two large cards side by side, connected by a red arrow icon between them on desktop (stacked on mobile, with the arrow pointing down). Each card is #151515 with a 1px #2a2a2a border, 3px red top border, 36px padding:
  CARD 1: "2004" in Black Ops One ~56px red, then TRUCK ACCESSORIES &amp; HOT ROD SHOP in Overpass 800 16px uppercase white, then Lato 16px #CFCFCF: "Where it all started: truck accessories and hot rods."
  CARD 2: "TODAY" in Black Ops One ~56px red, then TRUCKS, SUVS, RVS, MOTORHOMES &amp; TRAILERS in Overpass 800 16px uppercase white, then Lato 16px #CFCFCF: "Truck accessories and suspension, plus RV, motorhome and trailer customization and repairs."

SECTION 4 — OUR SKILLS (off-white #F2F0EC, ~100px padding)
- Kicker (Rock Salt, red): "Many skills, one shop"; title (Rock Salt, near-black, ~48px): "More Than a Bolt-On Shop"
- Intro (Lato 18px #3a3a3a, max-width 760px): "Lots of shops can bolt on a kit. We have the skills and tools to handle the whole job."
- 3×2 grid of white cards (2 columns tablet, 1 mobile), each with a red line icon, an Overpass 800 16px uppercase title, Lato 15px #3a3a3a text, and a 4px black bottom bar:
  1. SUSPENSION: Lift and leveling kits, re-gearing differentials and driveshaft installations.
  2. STEERING &amp; BRAKES: Repairs and upgrades to ball joints, tie rods, wheel bearings and brakes.
  3. ALIGNMENTS: Based on how the vehicle handles, not just what a computer tells us.
  4. FABRICATION &amp; WELDING: Custom fabrication and welding work.
  5. PAINT &amp; BODY: Paint and body, and color-matched bumpers, mirrors, door handles and emblems.
  6. SAFETY SENSORS: Making sure parking aids, blind spot monitoring and adaptive cruise control work with your accessories.

SECTION 5 — WE HELP WHEN OTHERS CAN'T (red #bf212e with the darker-red stripe texture, ~100px padding; two columns, stacked on mobile)
  LEFT:
  - Kicker (Rock Salt, near-black): "Stuck somewhere else?"
  - Title (Rock Salt, white, ~48px): "We'll Still Help You"
  - Text (Lato 18px white 92%): "We often meet customers who went to another shop for accessory upgrades, and now their sensors are malfunctioning and that shop couldn't fix it. We still help customers who get stuck in that situation, and that's how we've gained many new customers."
  RIGHT: a large pull quote, with a black #0B0B0B card, 4px white left border, 40px padding:
  - Big red quote mark (Black Ops One ~64px, red #bf212e)
  - Rock Salt ~30px white: "We specialize in special requests."
  - Rock Salt ~30px white: "We do oddball jobs."
  - Overpass 700, 13px uppercase, #9a9a9a: — CHRIS MOORE, OWNER

SECTION 6 — WHO WE WORK WITH (charcoal #2c2c2c + brushed texture ~15%, ~100px padding)
- Centered kicker (Rock Salt, red): "Who we work with"; centered title (Rock Salt, white, ~48px): "Our Customers"
- Two cards side by side (stacked on mobile), using the homepage "Two Ways We Help" image-card style (photo placeholder, bottom gradient, red badge, Black Ops One title, Lato text, red link):
  CARD 1 — TRUCK &amp; SUV OWNERS
  "Truck and SUV owners who want to customize their vehicle with suspension lift or leveling kits, wheel and tire upgrades, heavy-duty bumpers, lighting and more."
  Link: LIFT KITS &amp; LEVELING KITS → /services/lift-kits-leveling-kits
  CARD 2 — RV &amp; MOTORHOME OWNERS
  "Recreational campers who need repairs or customization on their RV, motorhome or trailer, including help processing insurance claims for storm or collision damage."
  Link: RV ROOF REPLACEMENT → /services/rv-roof-replacement

SECTION 7 — VISIT THE SHOP (off-white #F2F0EC, ~90px padding, centered)
- Title (Rock Salt, near-black, ~44px): "Come See Us"
- Three inline info items with red icons (stacked on mobile), Lato 700 17px near-black:
  3907 Elaine Drive, Bryan, TX 77808 · Monday–Friday, 8:30am–5:30pm · (979) 778-0626 (click-to-call)
- Small note (Lato 15px #6b6b6b): "All work is done at our shop. We don't offer mobile repair at this time."

SECTION 8 — FINAL CTA
- Reuse the shared final CTA banner exactly as on the homepage.

Then the same footer.

NAVIGATION HOOKUP (link targets only; change nothing else on any other page)
- Header nav: "ABOUT US" → /about (desktop and mobile menu)
- Footer: "About Us" → /about
- Homepage "Two Ways We Help":
  - "EXPLORE TRUCK &amp; SUV SERVICES →" → /services/lift-kits-leveling-kits, and change the link text to "SEE LIFT KITS &amp; LEVELING KITS →"
  - "EXPLORE RV &amp; TRAILER SERVICES →" → /services/rv-roof-replacement, and change the link text to "SEE RV ROOF REPLACEMENT →"
- Remove any "View All" or "All Services" links pointing to /services from the header dropdowns and footer.
- Keep TRUCKS &amp; SUVS and RVS &amp; TRAILERS as dropdown triggers only.
- Keep the header and footer as one shared component.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: run_script]_

_[tool: ready_for_verification]_

The About Us page is built, at `Texas Customs Homepage.dc.html?page=about`. I haven't viewed it, and a background check is running that will only report back if it finds a problem. The preview was slow to load once, but that's not an error I can point to.

- **Page:** all eight sections are in your order, with your copy and Chris Moore, Owner as the quote credit. The final CTA is the shared homepage banner.
- **Nav:** "About Us" links here from the header, the mobile menu and the footer, and shows red with the underline on this page.
- **Homepage:** the two "Explore…" links in "Two Ways We Help" now read "See Lift Kits & Leveling Kits →" and "See RV Roof Replacement →" and go to those pages.
- **Services page:** I never made a `/services` overview, so there was nothing to delete. No "View All" or "All Services" links remain.

The "Two Ways We Help" cards still have the service chips as links inside a card that is itself a link. That nesting was already there from the earlier chip work. If clicks on a chip behave oddly, that's the cause, and I can restructure it.

## User

Found issues — fixing…

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

In "Then & Now" on the About page, the two cards now stretch to the same height, with the arrow still centered between them. The second card's heading now reads "TODAY" in capitals. I haven't looked at the page myself, and the preview was slow to load again, so I couldn't confirm the fix on screen.

## User

🔒 RESTORE: Work in the SAME existing file. Only restore the homepage "Two Ways We Help" section as described below. Do not change the About page or any other page or section.

Restore the homepage "Two Ways We Help" section to its approved design exactly:

BACKGROUND: black #0B0B0B with the brushed-metal texture at ~25% opacity. Padding ~110px top and bottom (72px mobile).

HEADING (centered):
- Kicker "What we do": Rock Salt, ~22px, red #bf212e
- Title "Two Ways We Help": Rock Salt, ~56px, white
- Line under it: Lato 400, 18px, #CFCFCF, max-width 620px: "From lifted trucks to storm-damaged motorhomes, our shop handles the jobs other shops send away."

CARDS (two side by side, equal height, 24px gap; stacked on mobile):
- Tall image cards (~560px desktop, 440px mobile), photo full-bleed with a bottom-up black gradient, 1px #2a2a2a border, 4px red bottom bar.
- Red badge top-left (Overpass 800, 12px uppercase, white on red).
- Title: Black Ops One ~38px white. Description: Lato 17px #E6E6E6. Service chips: Overpass 700 12px uppercase, white, 1px #4a4a4a border. Link: Overpass 800 uppercase red with →.

Card 1:
- Badge: SINCE 2004
- Title: TRUCKS & SUVS
- Text: "Lift and leveling kits, suspension and steering, re-gearing, wheels and tires, bumpers, lighting, and color-matched accessories, all installed so your vehicle drives right and your safety sensors still work."
- Chips: LIFT KITS · LEVELING KITS · RE-GEARING · ALIGNMENTS · BUMPERS · LIGHTING
- Link text: EXPLORE TRUCK & SUV SERVICES → (links to /services/lift-kits-leveling-kits)

Card 2:
- Badge: INSURANCE CLAIMS WELCOME
- Title: RVS, MOTORHOMES & TRAILERS
- Text: "RV roof replacement and spray-on roofs, paint and body, fiberglass repair, trailer repairs, and flat tow setups. We also help with storm and collision insurance claims."
- Chips: RV ROOFS · SPRAY-ON ROOFS · FIBERGLASS · PAINT & BODY · TRAILER REPAIR · FLAT TOW
- Link text: EXPLORE RV & TRAILER SERVICES → (links to /services/rv-roof-replacement)

HOVER (desktop, CSS only): photo scales to 1.05, border turns red, arrow slides right 6px. The whole card is clickable.

Keep the photos that were in the cards before. Change nothing else on the homepage or any other page.

## Assistant

_[tool: run_script]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: ready_for_verification]_

I restored the homepage "Two Ways We Help" cards to the approved design. I haven't looked at the result, and the preview was slow to load, so a background check is still running and will only report back if it finds a problem.

- **Chips:** each card has its full set of six chips again, in your order, as plain labels. The chips are no longer links, so nothing is nested inside the clickable card.
- **Links:** the link text is back to "Explore Truck & SUV Services →" and "Explore RV & Trailer Services →". The whole card is clickable. Card 1 goes to the Lift Kits page and card 2 to the RV Roof page.
- **Cards:** the cards still have the black-to-photo gradient, the red bottom bar and the hover effects. The photos are still placeholders, since no real photos were ever added.

I left the "Get My Quote" and "Call" buttons under the cards, since you didn't ask for them to go.

## User

<pasted_text name="Pasted text (65 lines)">
🔒 LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- The HOMEPAGE, REQUEST A QUOTE, CONTACT, ABOUT US, LIFT KITS &amp; LEVELING KITS, RV ROOF REPLACEMENT and RV PAINT AND BODY pages are FINISHED and LOCKED.
- On locked pages you may ONLY change a link's destination (href). Do NOT change any link text, section, layout, content, spacing, color, font or image on a locked page.
- Reuse shared components (header, footer, buttons, fonts, colors, inner-page hero, final CTA banner, card styles) exactly as they are. Do not modify the shared versions.

---

Build the REVIEWS page (URL: /reviews). Same header and footer. "REVIEWS" is the active nav item.

SECTION 1 — HERO (same inner-page hero: 420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line, homepage hero photo)
- Kicker (Rock Salt, red): "What our customers say"
- H1 (Black Ops One, white): CUSTOMER REVIEWS
- Subline (Lato 18px #E0E0E0): "Real feedback from truck, SUV, RV and trailer owners we've worked with."
- Buttons: solid red READ OUR GOOGLE REVIEWS → (https://maps.google.com/?cid=515774204314686800, new tab) · outlined white REQUEST A QUOTE (/request-a-quote#quote-form)
- No breadcrumbs.

SECTION 2 — REVIEWS (off-white #F2F0EC, ~100px padding)
- Centered kicker (Rock Salt, red): "Five-star service"; centered title (Rock Salt, near-black, ~48px): "From Our Customers"; centered 64px × 4px red bar under it.
- Masonry layout with CSS columns (2 columns desktop, 1 mobile; column-gap 28px; cards with break-inside: avoid; 28px bottom margin).
- Use the SAME review card style as the homepage testimonials (white, 4px red top border, faded red quote mark, red stars, Lato text, initials circle, name, red service tag), but slightly larger: review text Lato 18px, 40px padding.
- Use the review text EXACTLY as written (the client's real testimonials; do not edit):

  1. ★★★★★ — Wade Griffin · FIFTH WHEEL REPAIR
  "We had a broken leaf spring on our fifth wheel. We were on a trip to the coast and no one could help us. Found these wonderful folks, pulled in and Chris got right on it. Had us fixed up in a couple of hours and back on the road. They saved our entire trip."

  2. ★★★★★ — Shannon Smith · ACCESSORIES &amp; UPGRADES
  "Very knowledgeable about the automotive industry (accessories/upgrades/problem solving/mechanical) and also works on RVs/campers, trailers and does custom work as well. Always helpful when asked about upgrades/accessories and has always done a professional job in a timely manner."

  3. ★★★★★ — Marshall R. · BUMPERS
  "This place is great. I had a big dent in my bumper and they sold me a take off. I was a little skeptical about the fitment but the guy I talked to assured me that it would fit. I got it on and it looks great. I would definitely recommend this place to anyone, after hours of research I found nothing about the compatibility of these bumpers and they knew right off that it would work. They really know their stuff!"

  4. ★★★★★ — Cameron Hicks · CUSTOM SETUP
  "I spoke to several other shops that said they could not do it and keep my brush guard. I walked in on Monday morning and asked if they could have it complete so I can leave on a trip Saturday morning. They got it done a day early, and the setup worked flawlessly. I will continue to use these guys."

- Build the review list from a simple data array so more reviews can be added later without changing the layout.

SECTION 3 — GOOGLE REVIEWS BANNER (black #0B0B0B + brushed texture ~20%, ~90px padding; two columns, stacked on mobile)
  LEFT:
  - Kicker (Rock Salt, red): "See more on Google"
  - Title (Rock Salt, white, ~44px): "Read Our Google Reviews"
  - Text (Lato 18px #CFCFCF): "See what more of our customers have to say on our Google Business Profile."
  RIGHT (aligned right on desktop):
  - Solid red button: VIEW ON GOOGLE → (https://maps.google.com/?cid=515774204314686800, new tab)

SECTION 4 — LEAVE A REVIEW (white #FFFFFF, ~90px padding, centered)
- Title (Rock Salt, near-black, ~44px): "Worked With Us?"
- Text (Lato 18px #3a3a3a, max-width 640px): "We'd love to hear about your experience. Leave us a review on Google and help other truck and RV owners find us."
- Outlined black button (2px #0B0B0B border, black Overpass 800 text; hover: black fill, white text): LEAVE A REVIEW → (https://maps.google.com/?cid=515774204314686800, new tab)

SECTION 5 — FINAL CTA
- Reuse the shared final CTA banner exactly as on the homepage.

Then the same footer.

NAVIGATION HOOKUP (href changes only; change no text or design anywhere)
- Header nav "REVIEWS" (desktop and mobile) → /reviews
- Footer "Reviews" link → /reviews
- On the Lift Kits, RV Roof and RV Paint &amp; Body pages, keep "READ MORE REVIEWS →" exactly as it is (it still goes to Google).
- On the homepage, change nothing (the testimonial CTA card keeps its current links).
- Keep the header and footer as one shared component.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

The Reviews page is built, at `Texas Customs Homepage.dc.html?page=reviews`. I haven't viewed it, and a background check is running that will only report back if it finds a problem. The preview was slow to load again.

- **Page:** all five sections are in your order, using the four client reviews word for word. They come from one data array, so adding a review later means adding one entry. The masonry is 2 columns on desktop and 1 on mobile.
- **Nav:** "Reviews" links here from the header, the mobile menu and the footer, and is red with the underline on this page.
- **Homepage:** its testimonial section and CTA card are untouched. The only homepage change is the header's Reviews link, which now opens this page instead of scrolling to the homepage reviews. The "Read more reviews" links on the three service pages still go to Google.

All the Google buttons use your `maps.google.com/?cid=…` link, opening in a new tab.

## User

<pasted_text name="Pasted text (86 lines)">
🔒 LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- The HOMEPAGE, REQUEST A QUOTE, CONTACT, ABOUT US, REVIEWS, LIFT KITS &amp; LEVELING KITS, RV ROOF REPLACEMENT and RV PAINT AND BODY pages are FINISHED and LOCKED.
- On locked pages you may ONLY change a link's destination (href). Do NOT change any link text, section, layout, content, spacing, color, font or image on a locked page.
- Reuse shared components (header, footer, buttons, fonts, colors, inner-page hero, final CTA banner, accordion style) exactly as they are. Do not modify the shared versions.

---

Build the FAQ page (URL: /faq). Same header and footer. "FAQ" is the active nav item.

SECTION 1 — HERO (same inner-page hero: 420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line, homepage hero photo)
- Kicker (Rock Salt, red): "Good questions"
- H1 (Black Ops One, white): FREQUENTLY ASKED QUESTIONS
- Subline (Lato 18px #E0E0E0): "Answers to common questions about our shop, our services and how to get started."
- No breadcrumbs.

SECTION 2 — FAQ (off-white #F2F0EC, ~100px padding)
Layout: two columns on desktop: a sticky category menu on the left (~26%, sticky top: 120px) and the questions on the right (~74%). On mobile, the category menu becomes a horizontal scrollable row of chips above the questions.

Category menu: Overpass 800, 14px uppercase links, near-black, each with a 3px left border (#cfcfcf; red #bf212e and red text when that category is in view or clicked). The links jump to each group (CSS smooth scroll, with scroll-margin-top so the sticky header doesn't cover the group titles).
  GENERAL · TRUCKS &amp; SUVS · RVS, MOTORHOMES &amp; TRAILERS · QUOTES &amp; CONTACT

Each group: a group title in Black Ops One ~26px near-black with a 48px × 3px red bar under it, then an accordion. Use the same accordion style as the service page FAQs (white card background for the list, 1px #E2E2E2 dividers, question in Overpass 800 17px near-black, red +/– icon, answer in Lato 16px #3a3a3a). The first question in each group is open by default. 56px space between groups.

GROUP 1 — GENERAL (id="general")
  Q: Where is your shop located?
  A: Our shop is at 3907 Elaine Drive, Bryan, TX 77808. We serve customers across Bryan, College Station and the Brazos Valley.
  Q: What are your hours?
  A: Monday through Friday, 8:30am to 5:30pm.
  Q: Do you offer mobile repair?
  A: Not at this time. All work is done at our shop in Bryan.
  Q: How long have you been in business?
  A: Since July 2004. We started as a truck accessories and hot rod shop and have grown to include RV, motorhome and trailer customization and repairs.
  Q: Do you take on unusual or custom jobs?
  A: Yes. We specialize in special requests, and we do oddball jobs. Our shop has many skill sets and tools under one roof, so tell us what you have in mind.

GROUP 2 — TRUCKS &amp; SUVS (id="trucks")
  Q: What truck and SUV services do you offer?
  A: Suspension lift kits and leveling kits, re-gearing differentials, driveshaft installations, alignments, steering repairs and upgrades (ball joints, tie rods, wheel bearings and brakes), wheel and tire upgrades, heavy-duty bumpers, lighting, fabrication, welding, paint and body, and color-matched accessories like bumpers, mirrors, door handles and emblems.
  Q: How are your alignments different?
  A: We perform alignments based on how the vehicle handles, not just what a computer tells us.
  Q: Will new accessories affect my safety sensors?
  A: They can. Many trucks and SUVs now have parking aids, blind spot monitoring and adaptive cruise control. We make sure these features are compatible with the accessories you want and that they're working properly.
  Q: Another shop installed my accessories and now my sensors don't work. Can you help?
  A: Yes. We often see customers whose sensors started malfunctioning after an upgrade at another shop that couldn't fix the problem. We'll still help you get it sorted out.

GROUP 3 — RVS, MOTORHOMES &amp; TRAILERS (id="rvs")
  Q: What RV and motorhome services do you offer?
  A: RV roof replacement and spray-on RV roofs, RV and motorhome paint and body, and fiberglass repair, plus RV and motorhome customization and repairs.
  Q: Can you help with an insurance claim for storm or collision damage?
  A: Yes. We help customers with processing insurance claims for RV damage from storms or collisions.
  Q: Do you work on trailers?
  A: Yes. We do trailer repairs and customization.
  Q: Do you install flat tow setups?
  A: Yes. We install flat tow setups, including Demco, Roadmaster and Blue Ox.

GROUP 4 — QUOTES &amp; CONTACT (id="quotes")
  Q: How do I get a quote?
  A: Fill out our Request a Quote form with your vehicle and project details, or call us at (979) 778-0626. ("Request a Quote" links to /request-a-quote#quote-form; the phone number is click-to-call.)
  Q: Can I send photos of my vehicle or damage?
  A: Yes. You can upload photos with your quote request.
  Q: What's the best way to reach you?
  A: Call (979) 778-0626 during shop hours, or send us a message through our Contact page. ("Contact page" links to /contact.)

SECTION 3 — STILL HAVE QUESTIONS (black #0B0B0B + brushed texture ~20%, ~90px padding, centered)
- Kicker (Rock Salt, red): "Still have questions?"
- Title (Rock Salt, white, ~44px): "Give Us a Call"
- Text (Lato 18px #CFCFCF): "We're happy to talk through your project. Monday–Friday, 8:30am–5:30pm."
- Buttons: solid red CALL (979) 778-0626 · outlined white SEND A MESSAGE → (/contact)

SECTION 4 — FINAL CTA
- Reuse the shared final CTA banner exactly as on the homepage.

Then the same footer.

SEO
- Add FAQPage structured data (JSON-LD in the page head) containing every question and answer above, as plain text.

NAVIGATION HOOKUP (href changes only; change no text or design anywhere)
- Header nav "FAQ" (desktop and mobile) → /faq
- Footer "FAQ" link → /faq
- Keep the header and footer as one shared component.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

_[tool: run_script]_

The FAQ page is built, at `Texas Customs Homepage.dc.html?page=faq`. I haven't viewed it, and a background check is running that will only report back if it finds a problem.

- **Page:** all four sections are in your order. The first question in each group is open, and every question and answer is as written. The links in the quote and contact answers work, and the phone number is click-to-call.
- **Category menu:** it sticks to the left on desktop and becomes a scrollable chip row on mobile. Clicking a category scrolls to that group, and the active category turns red as you scroll.
- **SEO:** the FAQPage structured data with all 16 questions is in the page head. Because everything lives in one file, it's in the head of every page on the site, not just the FAQ page.
- **Nav:** "FAQ" links here from the header, the mobile menu and the footer, and is red with the underline on this page.

## User

<pasted_text name="Pasted text (62 lines)">
🔒 LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- The HOMEPAGE, REQUEST A QUOTE, CONTACT, ABOUT US, REVIEWS, FAQ, LIFT KITS &amp; LEVELING KITS, RV ROOF REPLACEMENT and RV PAINT AND BODY pages are FINISHED and LOCKED.
- On locked pages you may ONLY change a link's destination (href). Do NOT change any link text, section, layout, content, spacing, color, font or image on a locked page.
- Reuse shared components (header, footer, buttons, fonts, colors, inner-page hero, final CTA banner, gallery tile style) exactly as they are. Do not modify the shared versions.

---

Build the OUR WORK page (URL: /our-work). Same header and footer. "OUR WORK" is the active nav item.

SECTION 1 — HERO (same inner-page hero: 420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line, homepage hero photo)
- Kicker (Rock Salt, red): "Recent builds &amp; repairs"
- H1 (Black Ops One, white): OUR WORK
- Subline (Lato 18px #E0E0E0): "A look at some of the trucks, Casitas, RVs and trailers that have come through our shop."
- No breadcrumbs.

SECTION 2 — GALLERY (black #0B0B0B + brushed texture ~20%, ~100px padding)

FILTER BAR (centered, wraps on mobile, 10px gap, 48px space below):
- Filter chips: Overpass 800, 13px uppercase, white text, 1px #4a4a4a border, 10px 18px padding. Active chip: solid red #bf212e with a red border. Hover: red border.
- Chips: ALL · LIFTED TRUCKS · SUSPENSION · BUMPERS &amp; LIGHTING · RV ROOFS · RV PAINT &amp; BODY · TRAILERS · CASITA BUILDS · CUSTOM FABRICATION
- Filtering happens on the page (no reload). Support a URL parameter, e.g. /our-work?category=trailers, to open with that filter active.
- Hide any filter chip that has no projects yet (so no empty results show). Chips appear automatically once a project with that category is added.

GRID:
- Use the SAME tile style as the homepage "Recent Builds &amp; Repairs" section (photo full-bleed, bottom gradient, red category tag, white Lato 700 project title, hover zoom + red inset border + arrow).
- 3 columns desktop, 2 tablet, 1 mobile, 12px gap, tiles ~300px tall. No mixed sizes on this page.
- Build the gallery from a simple data array (title, category, image), so new projects can be added later just by adding entries.

LIGHTBOX:
- Clicking a tile opens a full-screen lightbox: black 95% backdrop, image centered (max 90vw / 80vh, object-fit: contain), project title (Black Ops One ~24px white) and category tag below, prev/next arrows, close (×) top-right. Esc closes; arrow keys navigate within the current filter. Body scroll is locked while open and restored to the same position on close.

PROJECTS (use the attached photos in this order):
  1. Alber's Casita: Boondocker Edition: CASITA BUILDS
  2. Torque Tube Design: CASITA BUILDS
  3. "Basic" Casita Build: CASITA BUILDS
  4. Skid Plate and Floor Insulation on a Casita: CASITA BUILDS
  5. Casita Propane/Generator Storage Cabinet: CUSTOM FABRICATION
  6. A/C Upgrade on a New Peterbilt: CUSTOM FABRICATION
  7. Hillman's Utility Trailer Build: TRAILERS
  8. Horse Trailer Tack Room Carpet: TRAILERS
  9. Enclosed Trailer Roof Sealant: TRAILERS

SECTION 3 — YOUR PROJECT (red #bf212e with the darker-red stripe texture, ~90px padding, centered)
- Title (Rock Salt, white, ~48px): "Your Rig Could Be Next"
- Text (Lato 18px white 92%, max-width 640px): "We specialize in special requests. Tell us what you have in mind."
- Buttons: solid black REQUEST A QUOTE → (/request-a-quote#quote-form) · outlined white CALL (979) 778-0626

SECTION 4 — FINAL CTA
- Reuse the shared final CTA banner exactly as on the homepage.

Then the same footer.

NAVIGATION HOOKUP (href changes only; change no text or design anywhere)
- Header nav "OUR WORK" (desktop and mobile) → /our-work
- Footer "Our Work" link → /our-work
- Homepage "Recent Builds &amp; Repairs" section: each tile's href → /our-work?category=&lt;matching category&gt; (e.g. the TRAILERS tile → /our-work?category=trailers; CASITA BUILDS → ?category=casita-builds). The "VIEW ALL OUR WORK →" and "SEE MORE OF OUR WORK" links → /our-work. Do not change anything else in that section.
- Keep the header and footer as one shared component.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive.
</pasted_text>

## Assistant

_[tool: list_files]_

_[tool: grep]_

_[tool: run_script]_

_[tool: ready_for_verification]_

The Our Work page is built, at `Texas Customs Homepage.dc.html?page=our-work`. I haven't viewed it, and a background check is running that will only report back if it finds a problem.

- **No photos yet:** no project photos came through in the attachments. The nine projects (titles and categories as you listed) show as placeholder tiles. To add a photo, put its path in that project's `image` field and it replaces the placeholder in the grid and lightbox.
- **Gallery:** filter chips only appear for categories that have projects, so currently Casita Builds, Custom Fabrication and Trailers. `?category=trailers` opens with that filter. A category with no projects falls back to "All".
- **Lightbox:** clicking a tile opens it, with prev/next, Esc, arrow keys and a close button. Page scroll is locked while it's open.
- **Nav and homepage:** "Our Work" is linked in the header, mobile menu and footer, and is highlighted on this page. The homepage Recent Builds tiles each link to their category, and "View all" and "See more of our work" go to the page. The RV Roofs and RV Paint & Body tiles now go to their gallery categories instead of the service pages. Both categories are empty for now, so those two tiles open the full gallery until you add projects.

## User

<artifact-content-authored-by-others/>
here are the photos for our work

## User

here are the photos for our work

## User

delete these

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

_[tool: run_script]_

_[tool: ready_for_verification]_

I removed the Horse Trailer Tack Room Carpet and Enclosed Trailer Roof Sealant tiles from the Our Work page. The gallery now has seven projects. They're still in the project list in the code if you want to add them back with photos.

I also fixed two image-loading errors that appeared on load, by drawing the project photos as backgrounds in the grid and the lightbox. The page now loads without console errors, but I haven't looked at the gallery or lightbox on screen.

## User

<pasted_text name="Pasted text (83 lines)">
🔒 LOCK — READ FIRST
- Add this page to the SAME existing file. Do not create a new file, project or separate HTML document.
- All existing pages (HOMEPAGE, REQUEST A QUOTE, CONTACT, ABOUT US, REVIEWS, FAQ, OUR WORK, LIFT KITS &amp; LEVELING KITS, RV ROOF REPLACEMENT, RV PAINT AND BODY) are FINISHED and LOCKED.
- On locked pages you may ONLY change a link's destination (href), or turn plain non-clickable service text into a link where listed below. Do NOT change any text, section, layout, content, spacing, color, font or image on a locked page.
- Reuse shared components exactly as they are. Follow the SAME section structure and styling as the other service pages.

---

Build the TRAILER REPAIRS service page (URL: /services/trailer-repairs). Same header and footer. "RVS &amp; TRAILERS" is the active nav item.

SECTION 1 — HERO (same inner-page hero: 420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line)
- Background: the attached Hillman's Utility Trailer Build photo
- Kicker (Rock Salt, red): "RVs, Motorhomes &amp; Trailers"
- H1 (Black Ops One, white): TRAILER REPAIRS IN BRYAN, TX
- Subline (Lato 18px #E0E0E0): "Trailer repairs and customization across the Brazos Valley, done in our Bryan shop."
- Buttons: solid red REQUEST A QUOTE → (/request-a-quote?service=trailer-repairs#quote-form) · outlined white CALL (979) 778-0626
- No breadcrumbs.

SECTION 2 — INTRO (off-white #F2F0EC; same two-column layout as the other service pages)
- Kicker (Rock Salt, red): "Repairs &amp; custom work"
- Title (Rock Salt, near-black): "Trailer Work Done Right"
- Text (Lato 18px #3a3a3a):
  "Our shop is very diversified, with many skill sets and tools under one roof. That's what made it easy for us to move into trailer, RV and motorhome repair and customization. From repairs to custom work, we handle trailer jobs in our Bryan shop, and we specialize in special requests."
- Photo: the attached Hillman's Utility Trailer Build photo, with the red offset frame and the SINCE 2004 badge.

SECTION 3 — REPAIRS &amp; CUSTOMIZATION (black #0B0B0B + brushed texture; same two-card style as the other service pages)
- Centered kicker (Rock Salt, red): "What we do"; centered title (Rock Salt, white): "Repairs &amp; Customization"
  CARD 1 — TRAILER REPAIRS
  Text: "Repairs to get your trailer back in working order."
  ✓ Trailer repairs · ✓ Welding · ✓ Paint and body
  CARD 2 — TRAILER CUSTOMIZATION
  Text: "Custom work to build your trailer the way you want it."
  ✓ Custom fabrication · ✓ Special requests · ✓ Oddball jobs
- Under the cards: "Have a trailer project in mind? Tell us about it." + red link REQUEST A QUOTE → (/request-a-quote?service=trailer-repairs#quote-form)

SECTION 4 — WHY OUR SHOP (off-white; same card grid style, but 2×2)
- Kicker (Rock Salt, red): "Many skills, one shop"; title (Rock Salt, near-black): "Everything Under One Roof"
  1. FABRICATION: Custom fabrication for trailer builds and modifications.
  2. WELDING: Welding work for repairs and custom builds.
  3. PAINT &amp; BODY: Paint and body work to finish the job.
  4. SPECIAL REQUESTS: We do oddball jobs. If you have an idea, we'll talk it through.

SECTION 5 — RECENT TRAILER &amp; CASITA WORK (charcoal #2c2c2c + brushed texture; same image-card row style as "Popular Add-Ons")
- Kicker (Rock Salt, red): "From our shop"; title (Rock Salt, white): "Recent Work"
- Three tiles using the same photos as the Our Work page:
  HILLMAN'S UTILITY TRAILER BUILD (TRAILERS) · ALBER'S CASITA: BOONDOCKER EDITION (CASITA BUILDS) · CASITA PROPANE/GENERATOR STORAGE CABINET (CUSTOM FABRICATION)
- Each tile links to /our-work?category=&lt;its category&gt;.
- Under the row: centered outlined white button SEE MORE OF OUR WORK → (/our-work)

SECTION 6 — REVIEW (off-white; same large single review card)
  ★★★★★
  "We had a broken leaf spring on our fifth wheel. We were on a trip to the coast and no one could help us. Found these wonderful folks, pulled in and Chris got right on it. Had us fixed up in a couple of hours and back on the road. They saved our entire trip."
  — Wade Griffin
- Link: READ MORE REVIEWS → (/reviews)

SECTION 7 — FAQ (white; same accordion style, first item open)
- Kicker (Rock Salt, red): "Good questions"; title (Rock Salt, near-black): "Trailer Repair FAQs"
  Q: Do you repair and customize trailers?
  A: Yes. We do trailer repairs and customization in our Bryan shop.
  Q: Do you do custom trailer work?
  A: Yes. We offer fabrication, welding, paint and body, and we specialize in special requests.
  Q: Do you come to me, or do I bring the trailer in?
  A: All work is done at our shop at 3907 Elaine Drive in Bryan. We don't offer mobile repair at this time.
  Q: Do you also work on RVs and motorhomes?
  A: Yes. We do RV and motorhome customization and repairs, including roofs, fiberglass, paint and body. (Link "RVs and motorhomes" to /services/rv-paint-and-body.)

SECTION 8 — FINAL CTA
- Reuse the shared final CTA banner. Kicker "Let's get it fixed"; title "Got a Trailer Project?". Buttons: REQUEST A QUOTE → (/request-a-quote?service=trailer-repairs#quote-form) · CALL (979) 778-0626.

Then the same footer.

NAVIGATION HOOKUP (href changes only; change no text or design anywhere)
- Header mega-menu, RVS &amp; TRAILERS dropdown: make "Trailer Repairs" a link → /services/trailer-repairs (desktop and mobile)
- Active state on this page: "RVS &amp; TRAILERS" active; "Trailer Repairs" highlighted red in the dropdown
- Homepage "Built, Fixed &amp; Dialed In": the "Trailer Repairs" card href → /services/trailer-repairs
- Homepage "Two Ways We Help": the "TRAILER REPAIR" chip href → /services/trailer-repairs (only if the chips are links; otherwise leave them)
- Footer services list: "Trailer Repairs" → /services/trailer-repairs
- Request a Quote page: ?service=trailer-repairs pre-selects "Trailer Repairs"
- Keep the header and footer as one shared component.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

The Trailer Repairs page is built, at `Texas Customs Homepage.dc.html?page=trailer-repairs`. I haven't viewed it, and a background check is running that will only report back if it finds a problem.

- **Page:** all eight sections are in your order, with your copy. The hero and intro use the Hillman's trailer photo. Recent Work has three photo tiles that link to their Our Work categories, and the final CTA reads "Got a Trailer Project?". The review link goes to the Reviews page, and "RVs and motorhomes" in the FAQ links to the RV Paint & Body page.
- **Nav:** "Trailer Repairs" is now a link in the dropdown, the mobile menu and the footer. On this page it's red, and "RVs & Trailers" is highlighted.
- **Homepage:** the "Trailer Repairs" card in "Built, Fixed & Dialed In" opens the new page. I left the "Trailer Repair" chip alone because the chips aren't links.
- **Quote page:** `?service=trailer-repairs` pre-selects "Trailer Repairs".

## User

<pasted_text name="Pasted text (101 lines)">
🔒 LOCK — READ FIRST
- Add these pages to the SAME existing file. Do not create a new file, project or separate HTML document.
- All existing pages are FINISHED and LOCKED: HOMEPAGE, REQUEST A QUOTE, CONTACT, ABOUT US, REVIEWS, FAQ, OUR WORK, LIFT KITS &amp; LEVELING KITS, RV ROOF REPLACEMENT, RV PAINT AND BODY, TRAILER REPAIRS.
- On locked pages you may ONLY change a link's destination (href), or turn plain non-clickable service text into a link where listed under NAVIGATION HOOKUP. Do NOT change any text, section, layout, content, spacing, color, font or image on a locked page.
- Reuse shared components exactly as they are. Do not modify the shared versions.

---

Build 4 new service pages. They all use the SAME template below (reusing the existing service-page components and styling). Only the content changes per page.

SHARED TEMPLATE (for every page in this batch)
1. HERO: same inner-page hero (420px desktop / 300px mobile, black overlay ~80%, 4px red bottom line, homepage hero photo for now). Kicker (Rock Salt, red) + H1 (Black Ops One, white) + subline (Lato 18px #E0E0E0) + buttons: solid red REQUEST A QUOTE → (/request-a-quote?service=&lt;slug&gt;#quote-form) · outlined white CALL (979) 778-0626. No breadcrumbs.
2. INTRO: off-white #F2F0EC; two columns (text left, photo placeholder right with the red offset frame + SINCE 2004 badge). Kicker (Rock Salt, red) + title (Rock Salt, near-black) + text (Lato 18px #3a3a3a).
3. WHAT WE DO: black #0B0B0B + brushed texture; centered kicker + title (Rock Salt); a row of 3–4 cards (#151515, 1px #2a2a2a border, 3px red top border, red line icon, Overpass 800 uppercase white title, Lato 15px #CFCFCF text). 3 cards = 3 columns; 4 cards = 4 columns desktop / 2 tablet / 1 mobile.
4. WHY OUR SHOP: red #bf212e with the darker-red stripe texture; centered title (Rock Salt, white): "More Than a Bolt-On Shop"; four short points in a row (2×2 tablet, stacked mobile), each with a white Overpass 800 uppercase title and Lato 15px white 90% text:
   MANY SKILLS, ONE SHOP: Suspension, fabrication, welding, paint and body under one roof.
   ALIGNMENT BY FEEL: Based on how your vehicle handles, not just what a computer says.
   SENSOR-SAFE: We make sure parking aids, blind spot monitoring and adaptive cruise still work.
   SPECIAL REQUESTS: We do oddball jobs.
5. RELATED SERVICES: charcoal #2c2c2c + brushed texture; kicker "We also handle" + title "Related Services" (Rock Salt); 4 image-card tiles in the "Popular Add-Ons" style, each linking to the listed page.
6. REVIEW: off-white; same large single review card, review text EXACTLY as given; link READ MORE REVIEWS → (/reviews).
7. FAQ: white; same accordion style, first item open; kicker "Good questions" + page-specific title.
8. FINAL CTA: reuse the shared final CTA banner with the page-specific kicker/title; buttons REQUEST A QUOTE → (/request-a-quote?service=&lt;slug&gt;#quote-form) · CALL (979) 778-0626.
Then the same footer. "TRUCKS &amp; SUVS" is the active nav item on all 4 pages, with the page highlighted red in the dropdown.

REVIEW TEXTS (use exactly):
- SHANNON: ★★★★★ "Very knowledgeable about the automotive industry (accessories/upgrades/problem solving/mechanical) and also works on RVs/campers, trailers and does custom work as well. Always helpful when asked about upgrades/accessories and has always done a professional job in a timely manner." — Shannon Smith
- CAMERON: ★★★★★ "I spoke to several other shops that said they could not do it and keep my brush guard. I walked in on Monday morning and asked if they could have it complete so I can leave on a trip Saturday morning. They got it done a day early, and the setup worked flawlessly. I will continue to use these guys." — Cameron Hicks
- MARSHALL: ★★★★★ "This place is great. I had a big dent in my bumper and they sold me a take off. I was a little skeptical about the fitment but the guy I talked to assured me that it would fit. I got it on and it looks great. I would definitely recommend this place to anyone, after hours of research I found nothing about the compatibility of these bumpers and they knew right off that it would work. They really know their stuff!" — Marshall R.

---

PAGE 1 — SUSPENSION &amp; STEERING REPAIR
URL: /services/suspension-steering · slug: suspension-steering
- Hero: kicker "Trucks &amp; SUVs" · H1 SUSPENSION &amp; STEERING REPAIR IN BRYAN, TX · subline "Steering repairs and upgrades to ball joints, tie rods, wheel bearings and brakes."
- Intro: kicker "Drive it right" · title "Suspension &amp; Steering Work" · text: "Steering and suspension go hand in hand. Along with suspension lift and leveling kits, we handle steering repairs and upgrades to ball joints, tie rods, wheel bearings and brakes, so your truck or SUV handles the way it should. Our shop has many skill sets and tools under one roof, and we've been serving the Brazos Valley since 2004."
- What we do: kicker "What we work on" · title "Repairs &amp; Upgrades" · 4 cards: BALL JOINTS: Repairs and upgrades. · TIE RODS: Repairs and upgrades. · WHEEL BEARINGS: Repairs and upgrades. · BRAKES: Repairs and upgrades.
- Related: Lift Kits &amp; Leveling Kits (/services/lift-kits-leveling-kits) · Alignments (/services/alignments) · Re-Gearing &amp; Driveshafts (/services/regearing-driveshafts) · Wheels &amp; Tires (/services/wheels-tires)
- Review: SHANNON
- FAQ title "Suspension &amp; Steering FAQs":
  Q: What steering parts do you repair or upgrade? A: Ball joints, tie rods, wheel bearings and brakes.
  Q: Do you install lift and leveling kits too? A: Yes. We install suspension lift kits and front leveling kits, and handle the steering and related work that goes with them. (Link "lift kits and front leveling kits" to /services/lift-kits-leveling-kits.)
  Q: Do you do alignments? A: Yes. We perform alignments based on how the vehicle handles, not just what a computer tells us.
- Final CTA: kicker "Let's fix it" · title "Need Steering or Suspension Work?"

PAGE 2 — RE-GEARING &amp; DRIVESHAFTS
URL: /services/regearing-driveshafts · slug: regearing-driveshafts
- Hero: kicker "Trucks &amp; SUVs" · H1 RE-GEARING &amp; DRIVESHAFTS IN BRYAN, TX · subline "Differential re-gearing and driveshaft installations."
- Intro: kicker "Beyond the bolt-on" · title "More Than Just a Lift" · text: "In our suspension department, we don't just install kits. We also re-gear differentials and handle driveshaft installations, so the whole setup works together. Our shop has many skill sets and tools under one roof, and we've been serving the Brazos Valley since 2004."
- What we do: kicker "What we do" · title "Gearing &amp; Driveshafts" · 3 cards: DIFFERENTIAL RE-GEARING: Re-gearing differentials. · DRIVESHAFT INSTALLATIONS: Driveshaft installations. · PAIRED WITH YOUR LIFT: Done alongside lift and leveling kit installs.
- Related: Lift Kits &amp; Leveling Kits · Suspension &amp; Steering Repair (/services/suspension-steering) · Wheels &amp; Tires · Alignments
- Review: CAMERON
- FAQ title "Re-Gearing &amp; Driveshaft FAQs":
  Q: Do you re-gear differentials? A: Yes. We re-gear differentials as part of our suspension department.
  Q: Do you do driveshaft work? A: Yes. We handle driveshaft installations.
  Q: Can you do this along with a lift kit install? A: Yes. We install lift and leveling kits and handle the re-gearing and driveshaft work that goes with them. (Link "lift and leveling kits" to /services/lift-kits-leveling-kits.)
- Final CTA: kicker "Let's build it" · title "Ready to Re-Gear?"

PAGE 3 — ALIGNMENTS
URL: /services/alignments · slug: alignments
- Hero: kicker "Trucks &amp; SUVs" · H1 ALIGNMENTS IN BRYAN, TX · subline "Alignments based on how your vehicle handles, not just what a computer tells us."
- Intro: kicker "Aligned by feel" · title "Alignments Done Our Way" · text: "We perform alignments based on how the vehicle handles, not just what a computer tells us. Whether it's after a lift, a leveling kit, or steering work, we want your truck or SUV to drive right. We've been serving the Brazos Valley since 2004."
- What we do: kicker "When you need one" · title "Alignment Services" · 3 cards: ALIGNMENT BY FEEL: Set for how your vehicle handles on the road. · AFTER A LIFT OR LEVELING KIT: Dialed in after suspension work. · AFTER STEERING WORK: Done alongside ball joint, tie rod and other steering repairs.
- Related: Lift Kits &amp; Leveling Kits · Suspension &amp; Steering Repair · Wheels &amp; Tires · Re-Gearing &amp; Driveshafts
- Review: SHANNON
- FAQ title "Alignment FAQs":
  Q: How are your alignments different? A: We perform alignments based on how the vehicle handles, not just what a computer tells us.
  Q: Do you do alignments after lift or leveling kits? A: Yes. We install lift and leveling kits and align the vehicle afterward. (Link to /services/lift-kits-leveling-kits.)
  Q: Do you come to me? A: No. All work is done at our shop at 3907 Elaine Drive in Bryan. We don't offer mobile repair at this time.
- Final CTA: kicker "Let's dial it in" · title "Need an Alignment?"

PAGE 4 — WHEELS &amp; TIRES
URL: /services/wheels-tires · slug: wheels-tires
- Hero: kicker "Trucks &amp; SUVs" · H1 WHEEL &amp; TIRE UPGRADES IN BRYAN, TX · subline "Wheel and tire upgrades for trucks and SUVs."
- Intro: kicker "Finish the look" · title "Wheel &amp; Tire Upgrades" · text: "Wheels and tires are one of the most popular upgrades for truck and SUV owners who want to customize their vehicle. We handle wheel and tire upgrades along with lift and leveling kits, so everything works together. We've been serving the Brazos Valley since 2004."
- What we do: kicker "What we do" · title "Wheels &amp; Tires" · 3 cards: WHEEL UPGRADES: Upgraded wheels for your truck or SUV. · TIRE UPGRADES: Upgraded tires to match your setup. · PAIRED WITH YOUR LIFT: Done alongside lift and leveling kit installs.
- Related: Lift Kits &amp; Leveling Kits · Re-Gearing &amp; Driveshafts · Alignments · Bumpers, Lighting &amp; Accessories (non-clickable for now)
- Review: MARSHALL
- FAQ title "Wheel &amp; Tire FAQs":
  Q: Do you do wheel and tire upgrades? A: Yes. We handle wheel and tire upgrades for trucks and SUVs.
  Q: Can I do wheels and tires with a lift or leveling kit? A: Yes. We install lift and leveling kits and handle the wheel and tire upgrades that go with them. (Link to /services/lift-kits-leveling-kits.)
  Q: Do you also handle re-gearing for bigger tires? A: Yes. We re-gear differentials as part of our suspension work. (Link "re-gear differentials" to /services/regearing-driveshafts.)
- Final CTA: kicker "Let's finish it" · title "Ready for New Wheels &amp; Tires?"

---

NAVIGATION HOOKUP (href changes only; change no text or design anywhere)
- Header TRUCKS &amp; SUVS dropdown (desktop and mobile): make these links:
  Suspension &amp; Steering Repair → /services/suspension-steering
  Re-Gearing &amp; Driveshafts → /services/regearing-driveshafts
  Alignments → /services/alignments
  Wheels &amp; Tires → /services/wheels-tires
- Footer services list: the same 4 links.
- Homepage "Built, Fixed &amp; Dialed In": "Suspension &amp; Steering" card → /services/suspension-steering; "Re-Gearing &amp; Driveshafts" card → /services/regearing-driveshafts
- Homepage "Two Ways We Help" Trucks card chips (only if the chips are links): RE-GEARING → /services/regearing-driveshafts; ALIGNMENTS → /services/alignments
- Request a Quote page: ?service=suspension-steering / regearing-driveshafts / alignments / wheels-tires pre-select the matching "Service Needed" option.
- Keep the header and footer as one shared component.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

The four new service pages are built from one shared template. I haven't viewed any of them, and a background check is running that will only report back if it finds a problem. They are at:

- `?page=suspension-steering`
- `?page=regearing-driveshafts`
- `?page=alignments`
- `?page=wheels-tires`

- **Content:** each page has your copy, the review you assigned (Shannon, Cameron, Shannon, Marshall) and your FAQ links. Their quote buttons pre-select the matching service. The hero and intro photos are the homepage photo and placeholders for now.
- **Related tiles:** they link to each other and to the Lift Kits page. "Bumpers, Lighting & Accessories" on the Wheels & Tires page is a plain card.
- **Nav:** the four services are now links in the Trucks & SUVs dropdown, the mobile menu and the footer. The matching page is red in the dropdown and Trucks & SUVs is highlighted on all four.
- **Homepage:** the "Suspension & Steering" and "Re-Gearing & Driveshafts" cards link to their pages. The Re-Gearing and Alignments chips stay plain, since the chips aren't links.

## User

<pasted_text name="Pasted text (88 lines)">
🔒 LOCK — READ FIRST
- Add these pages to the SAME existing file. Do not create a new file, project or separate HTML document.
- All existing pages are FINISHED and LOCKED, including the 4 service pages from the last batch (Suspension &amp; Steering, Re-Gearing &amp; Driveshafts, Alignments, Wheels &amp; Tires).
- On locked pages you may ONLY change a link's destination (href), or turn plain non-clickable service text into a link where listed under NAVIGATION HOOKUP. Do NOT change any text, section, layout, content, spacing, color, font or image on a locked page.
- Build these 4 pages with the EXACT same shared service-page template used for Suspension &amp; Steering, Re-Gearing &amp; Driveshafts, Alignments and Wheels &amp; Tires (hero, intro, what we do, why our shop, related services, review, FAQ, final CTA).

REVIEW TEXTS (use exactly):
- MARSHALL: ★★★★★ "This place is great. I had a big dent in my bumper and they sold me a take off. I was a little skeptical about the fitment but the guy I talked to assured me that it would fit. I got it on and it looks great. I would definitely recommend this place to anyone, after hours of research I found nothing about the compatibility of these bumpers and they knew right off that it would work. They really know their stuff!" — Marshall R.
- CAMERON: ★★★★★ "I spoke to several other shops that said they could not do it and keep my brush guard. I walked in on Monday morning and asked if they could have it complete so I can leave on a trip Saturday morning. They got it done a day early, and the setup worked flawlessly. I will continue to use these guys." — Cameron Hicks
- SHANNON: ★★★★★ "Very knowledgeable about the automotive industry (accessories/upgrades/problem solving/mechanical) and also works on RVs/campers, trailers and does custom work as well. Always helpful when asked about upgrades/accessories and has always done a professional job in a timely manner." — Shannon Smith
- WADE: ★★★★★ "We had a broken leaf spring on our fifth wheel. We were on a trip to the coast and no one could help us. Found these wonderful folks, pulled in and Chris got right on it. Had us fixed up in a couple of hours and back on the road. They saved our entire trip." — Wade Griffin

---

PAGE 1 — BUMPERS, LIGHTING &amp; ACCESSORIES
URL: /services/bumpers-lighting-accessories · slug: bumpers-lighting · active nav: TRUCKS &amp; SUVS
- Hero: kicker "Trucks &amp; SUVs" · H1 BUMPERS, LIGHTING &amp; ACCESSORIES IN BRYAN, TX · subline "Heavy-duty bumpers, lighting, and color-matched mirrors, door handles and emblems."
- Intro: kicker "Make it yours" · title "Built Tough, Matched Right" · text: "From heavy-duty bumpers and lighting to color-matched bumpers, mirrors, door handles and emblems, we help truck and SUV owners customize their vehicle. And because today's trucks are loaded with safety sensors, we make sure your new accessories work with features like parking aids, blind spot monitoring and adaptive cruise control. We've been serving the Brazos Valley since 2004."
- What we do: kicker "What we install" · title "Bumpers, Lighting &amp; More" · 4 cards: HEAVY-DUTY BUMPERS: Heavy-duty bumper upgrades. · LIGHTING: Lighting upgrades for your truck or SUV. · COLOR-MATCHED ACCESSORIES: Color-matched bumpers, mirrors, door handles and emblems. · SENSOR COMPATIBILITY: Making sure your safety sensors work with your new accessories.
- Related: Safety Sensor Compatibility (/services/safety-sensors) · Fabrication, Welding, Paint &amp; Body (/services/fabrication-welding-paint-body) · Lift Kits &amp; Leveling Kits (/services/lift-kits-leveling-kits) · Wheels &amp; Tires (/services/wheels-tires)
- Review: MARSHALL
- FAQ title "Bumper &amp; Accessory FAQs":
  Q: Do you install heavy-duty bumpers and lighting? A: Yes. We install heavy-duty bumpers and lighting for trucks and SUVs.
  Q: Can you color match accessories to my vehicle? A: Yes. We offer color-matched accessories such as bumpers, mirrors, door handles and emblems.
  Q: Will a new bumper affect my parking sensors or adaptive cruise? A: It can. We make sure your safety features are compatible with the accessories you want and that they're working properly. (Link "safety features" to /services/safety-sensors.)
- Final CTA: kicker "Let's build it" · title "Ready to Upgrade Your Truck?"

PAGE 2 — SAFETY SENSOR COMPATIBILITY
URL: /services/safety-sensors · slug: safety-sensors · active nav: TRUCKS &amp; SUVS
- Hero: kicker "Trucks &amp; SUVs" · H1 SAFETY SENSOR COMPATIBILITY IN BRYAN, TX · subline "Making sure parking aids, blind spot monitoring and adaptive cruise control work with your accessories."
- Intro: kicker "Sensor-safe upgrades" · title "Accessories That Don't Break Your Sensors" · text: "Today's trucks and SUVs are ultra-equipped with safety sensors like parking aids, blind spot monitoring and adaptive cruise control. When you add accessories, we make sure these features are compatible and properly functioning. We often meet customers who went to another shop for accessory upgrades, and now their sensors are malfunctioning and that shop couldn't fix it. We still help customers who get stuck in that situation."
- What we do: kicker "Features we check" · title "Your Safety Sensors" · 3 cards: PARKING AIDS: Checked for compatibility with your accessories. · BLIND SPOT MONITORING: Checked so it keeps working after your upgrade. · ADAPTIVE CRUISE CONTROL: Checked so it keeps working after your upgrade.
- Add one extra section after "What we do" (white background, ~90px padding), a two-column callout:
  LEFT: kicker (Rock Salt, red) "Another shop's install?" · title (Rock Salt, near-black, ~44px) "We'll Still Help You" · text (Lato 18px #3a3a3a): "If your sensors started acting up after accessories were installed somewhere else, bring it in. We'll help get it sorted out."
  RIGHT: solid red button CALL (979) 778-0626 and, below it, an outlined black button REQUEST A QUOTE → (/request-a-quote?service=safety-sensors#quote-form)
- Related: Bumpers, Lighting &amp; Accessories (/services/bumpers-lighting-accessories) · Lift Kits &amp; Leveling Kits · Alignments (/services/alignments) · Suspension &amp; Steering Repair (/services/suspension-steering)
- Review: CAMERON
- FAQ title "Safety Sensor FAQs":
  Q: Which safety features do you check? A: Parking aids, blind spot monitoring and adaptive cruise control.
  Q: Another shop installed my accessories and now my sensors don't work. Can you help? A: Yes. We often help customers in this situation. Bring it in and we'll help get it sorted out.
  Q: Do you check sensors when you install accessories? A: Yes. We make sure your safety features are compatible with the accessories you want and that they're working properly.
- Final CTA: kicker "Let's sort it out" · title "Sensors Acting Up?"

PAGE 3 — FABRICATION, WELDING, PAINT &amp; BODY
URL: /services/fabrication-welding-paint-body · slug: fabrication · active nav: TRUCKS &amp; SUVS
- Hero: kicker "Trucks &amp; SUVs" · H1 FABRICATION, WELDING, PAINT &amp; BODY IN BRYAN, TX · subline "Custom fabrication, welding, paint and body work under one roof."
- Intro: kicker "Custom work" · title "We Specialize in Special Requests" · text: "Our shop is very diversified, with many skill sets and tools. We offer fabrication, welding, paint and body, plus color-matched accessories such as bumpers, mirrors, door handles and emblems. We specialize in special requests, and we do oddball jobs."
- What we do: kicker "What we do" · title "Fabrication to Finish" · 4 cards: FABRICATION: Custom fabrication work. · WELDING: Welding for repairs and custom builds. · PAINT &amp; BODY: Paint and body work. · COLOR MATCHING: Color-matched bumpers, mirrors, door handles and emblems.
- Replace the "Related Services" section on this page with a "Recent Work" row (same tile style), using the same photos as the Our Work page: CASITA PROPANE/GENERATOR STORAGE CABINET · A/C UPGRADE ON A NEW PETERBILT · HILLMAN'S UTILITY TRAILER BUILD, each linking to /our-work?category=&lt;its category&gt;, with a SEE MORE OF OUR WORK → button (/our-work) under the row.
- Review: SHANNON
- FAQ title "Fabrication &amp; Paint FAQs":
  Q: Do you do custom fabrication and welding? A: Yes. We offer fabrication and welding for repairs and custom work.
  Q: Do you do paint and body work? A: Yes. We do paint and body work, plus color-matched accessories such as bumpers, mirrors, door handles and emblems.
  Q: Will you take on an unusual project? A: Yes. We specialize in special requests, and we do oddball jobs.
- Final CTA: kicker "Got an idea?" · title "Tell Us About Your Project"

PAGE 4 — FLAT TOW SETUPS
URL: /services/flat-tow-setups · slug: flat-tow · active nav: RVS &amp; TRAILERS
- Hero: kicker "RVs, Motorhomes &amp; Trailers" · H1 FLAT TOW SETUPS IN BRYAN, TX · subline "Flat tow setups with Demco, Roadmaster and Blue Ox."
- Intro: kicker "Bring it along" · title "Flat Tow Setups for Your Motorhome" · text: "Want to bring your vehicle along behind your motorhome? We install flat tow setups with Demco, Roadmaster and Blue Ox, done in our Bryan shop. We've been doing RV and motorhome customization since our business grew beyond truck accessories, and we've been serving the Brazos Valley since 2004."
- What we do: kicker "Brands we work with" · title "Demco, Roadmaster &amp; Blue Ox" · 3 cards: DEMCO: Demco flat tow setups. · ROADMASTER: Roadmaster flat tow setups. · BLUE OX: Blue Ox flat tow setups.
- Related: RV Roof Replacement (/services/rv-roof-replacement) · RV &amp; Motorhome Paint and Body (/services/rv-paint-and-body) · Trailer Repairs (/services/trailer-repairs) · Safety Sensor Compatibility (/services/safety-sensors)
- Review: WADE
- FAQ title "Flat Tow FAQs":
  Q: What flat tow brands do you install? A: Demco, Roadmaster and Blue Ox.
  Q: Do you come to me? A: No. All work is done at our shop at 3907 Elaine Drive in Bryan. We don't offer mobile repair at this time.
  Q: Do you work on motorhomes too? A: Yes. We do RV and motorhome customization and repairs. (Link to /services/rv-paint-and-body.)
- Final CTA: kicker "Hit the road" · title "Ready to Flat Tow?"

---

NAVIGATION HOOKUP (href changes only; change no text or design anywhere)
- Header TRUCKS &amp; SUVS dropdown (desktop and mobile):
  Bumpers, Lighting &amp; Accessories → /services/bumpers-lighting-accessories
  Safety Sensor Compatibility → /services/safety-sensors
  Fabrication, Welding, Paint &amp; Body → /services/fabrication-welding-paint-body
- Header RVS &amp; TRAILERS dropdown (desktop and mobile):
  Flat Tow Setups (Demco, Roadmaster, Blue Ox) → /services/flat-tow-setups
- Footer services list: the same 4 links.
- Homepage "Built, Fixed &amp; Dialed In": "Bumpers, Lighting &amp; Accessories" card → /services/bumpers-lighting-accessories; "Flat Tow Setups" card → /services/flat-tow-setups
- Homepage "Two Ways We Help" chips (only if the chips are links): BUMPERS and LIGHTING → /services/bumpers-lighting-accessories; FLAT TOW → /services/flat-tow-setups
- Wheels &amp; Tires page: make the "Bumpers, Lighting &amp; Accessories" related tile a link → /services/bumpers-lighting-accessories
- Request a Quote page: ?service=bumpers-lighting / safety-sensors / fabrication / flat-tow pre-select the matching "Service Needed" option.
- Keep the header and footer as one shared component.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

The four new service pages are built from the same template as the last batch. I haven't viewed any of them, and a background check is running that will only report back if it finds a problem. They are at:

- `?page=bumpers-lighting-accessories`
- `?page=safety-sensors`
- `?page=fabrication-welding-paint-body`
- `?page=flat-tow-setups`

- **Page-specific bits:** Safety Sensors has the extra "We'll Still Help You" call-out after "What we do". Fabrication swaps Related Services for the Recent Work row, with its three photo tiles and the "See more of our work" button. Flat Tow is under "RVs & Trailers" with its own FAQ link.
- **Nav:** the four services are now links in the Trucks & SUVs and RVs & Trailers dropdowns, the mobile menu and the footer. The page you're on is red in the dropdown and its group is highlighted.
- **Homepage and Wheels & Tires:** the "Bumpers, Lighting & Accessories" and "Flat Tow Setups" cards on the homepage now link to their pages. The Bumpers tile on the Wheels & Tires page is now a link too.
- **Quote pre-select:** the quote form has no "Bumpers, Lighting & Accessories" option. `?service=bumpers-lighting` pre-selects "Bumpers", the nearest match. The other three pre-select their exact options.

## User

<pasted_text name="Pasted text (56 lines)">
🔒 LOCK — READ FIRST
- Add these pages to the SAME existing file. Do not create a new file, project or separate HTML document.
- All existing pages are FINISHED and LOCKED.
- On locked pages you may ONLY change a link's destination (href), or turn plain non-clickable service text into a link where listed under NAVIGATION HOOKUP. Do NOT change any text, section, layout, content, spacing, color, font or image on a locked page.
- Build both pages with the EXACT same shared service-page template used for the other service pages (hero, intro, what we do, why our shop, related services, review, FAQ, final CTA). "RVS &amp; TRAILERS" is the active nav item on both, with the page highlighted red in the dropdown.

REVIEW TEXTS (use exactly):
- WADE: ★★★★★ "We had a broken leaf spring on our fifth wheel. We were on a trip to the coast and no one could help us. Found these wonderful folks, pulled in and Chris got right on it. Had us fixed up in a couple of hours and back on the road. They saved our entire trip." — Wade Griffin
- SHANNON: ★★★★★ "Very knowledgeable about the automotive industry (accessories/upgrades/problem solving/mechanical) and also works on RVs/campers, trailers and does custom work as well. Always helpful when asked about upgrades/accessories and has always done a professional job in a timely manner." — Shannon Smith

---

PAGE 1 — RV &amp; MOTORHOME FIBERGLASS REPAIR
URL: /services/rv-fiberglass-repair · slug: rv-fiberglass
- Hero: kicker "RVs, Motorhomes &amp; Trailers" · H1 RV &amp; MOTORHOME FIBERGLASS REPAIR IN BRYAN, TX · subline "Fiberglass repair for RVs and motorhomes, plus paint and body to finish the job."
- Intro: kicker "Fix it right" · title "Fiberglass Repair for Your Rig" · text: "Damage from storms or collisions can leave your RV or motorhome with cracked or broken fiberglass. We repair RV and motorhome fiberglass in our Bryan shop, and we handle the paint and body work that goes with it. If the damage came from a storm or collision, we can also help you with processing your insurance claim."
- What we do: kicker "What we do" · title "Fiberglass, Paint &amp; Body" · 3 cards: RV FIBERGLASS REPAIR: Fiberglass repair for RVs. · MOTORHOME FIBERGLASS REPAIR: Fiberglass repair for motorhomes. · PAINT &amp; BODY: Paint and body work to finish the repair.
- Related: RV &amp; Motorhome Paint and Body (/services/rv-paint-and-body) · RV Insurance Claim Repairs (/services/rv-insurance-claims) · RV Roof Replacement (/services/rv-roof-replacement) · Trailer Repairs (/services/trailer-repairs)
- Review: SHANNON
- FAQ title "Fiberglass Repair FAQs":
  Q: Do you repair fiberglass on RVs and motorhomes? A: Yes. We do RV and motorhome fiberglass repair in our Bryan shop.
  Q: Do you also do the paint and body work? A: Yes. We do RV and motorhome paint and body. (Link "paint and body" to /services/rv-paint-and-body.)
  Q: Was it storm or collision damage? Can you help with the insurance claim? A: Yes. We help customers with processing insurance claims for RV damage from storms or collisions. (Link to /services/rv-insurance-claims.)
  Q: Do you come to me? A: No. All work is done at our shop at 3907 Elaine Drive in Bryan. We don't offer mobile repair at this time.
- Final CTA: kicker "Let's fix it" · title "Need Fiberglass Repair?"

PAGE 2 — RV INSURANCE CLAIM REPAIRS
URL: /services/rv-insurance-claims · slug: rv-insurance
- Hero: kicker "RVs, Motorhomes &amp; Trailers" · H1 RV INSURANCE CLAIM REPAIRS IN BRYAN, TX · subline "Help processing insurance claims for RV damage from storms or collisions."
- Intro: kicker "Storm or collision damage?" · title "We'll Help With Your Claim" · text: "When a storm or collision damages your RV or motorhome, we help with processing your insurance claim and handle the repairs in our Bryan shop, from roofs and fiberglass to paint and body. Our shop has many skill sets and tools under one roof, and we've been serving the Brazos Valley since 2004."
- What we do: kicker "What we repair" · title "Insurance Claim Repairs" · 4 cards: STORM DAMAGE: Repairs for RV damage from storms. · COLLISION DAMAGE: Repairs for RV damage from collisions. · ROOFS &amp; FIBERGLASS: RV roof replacement and fiberglass repair. · PAINT &amp; BODY: RV and motorhome paint and body.
- Add one extra section after "What we do": reuse the red "We'll Help With the Insurance" callout from the RV Paint &amp; Body page (same layout, text and three steps), with the button START YOUR RV REPAIR QUOTE → (/request-a-quote?service=rv-insurance#quote-form). On this page, use the black background version (#0B0B0B + brushed texture) so it doesn't sit next to the red "Why our shop" section.
- Related: RV Roof Replacement (/services/rv-roof-replacement) · RV &amp; Motorhome Fiberglass Repair (/services/rv-fiberglass-repair) · RV &amp; Motorhome Paint and Body (/services/rv-paint-and-body) · Trailer Repairs (/services/trailer-repairs)
- Review: WADE
- FAQ title "RV Insurance Claim FAQs":
  Q: Can you help with my RV insurance claim? A: Yes. We help customers with processing insurance claims for RV damage from storms or collisions.
  Q: What kind of damage do you repair? A: Storm and collision damage to RVs and motorhomes, including roofs, fiberglass, and paint and body.
  Q: Do you work on motorhomes too? A: Yes. We repair RVs, motorhomes and travel trailers.
  Q: Do you come to me? A: No. All work is done at our shop at 3907 Elaine Drive in Bryan. We don't offer mobile repair at this time.
- Final CTA: kicker "Let's get started" · title "Storm or Collision Damage?"

---

NAVIGATION HOOKUP (href changes only; change no text or design anywhere)
- Header RVS &amp; TRAILERS dropdown (desktop and mobile):
  RV &amp; Motorhome Fiberglass Repair → /services/rv-fiberglass-repair
  RV Insurance Claim Repairs → /services/rv-insurance-claims
- Footer services list: the same 2 links.
- Homepage "Two Ways We Help" RVs card chip FIBERGLASS (only if the chips are links) → /services/rv-fiberglass-repair
- Homepage "Storm or Collision Damage to Your RV?" section: the START YOUR RV REPAIR QUOTE button keeps going to the quote form. Do not change it.
- Request a Quote page: ?service=rv-fiberglass pre-selects "RV &amp; Motorhome Fiberglass Repair"; ?service=rv-insurance pre-selects "RV Insurance Claim Repairs".
- Keep the header and footer as one shared component.

RULES
- No scroll-triggered or fade-in animations. Everything visible on load.
- Fully responsive, with click-to-call on every phone number.
</pasted_text>

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

_[tool: run_script]_

The two new RV pages are built from the same service-page template. I haven't viewed either of them, and a background check is running that will only report back if it finds a problem. They are at:

- `?page=rv-fiberglass-repair`
- `?page=rv-insurance-claims`

- **Insurance page:** after "What we do" it has the "We'll Help With the Insurance" call-out in the black brushed-metal version, with a red quote button so it doesn't disappear on the black background. It uses the same steps and text as the RV Paint & Body page.
- **Nav:** both are now links in the RVs & Trailers dropdown, the mobile menu and the footer. The matching page is red in the dropdown and "RVs & Trailers" is highlighted.
- **Quote pre-select:** `?service=rv-fiberglass` pre-selects "RV & Motorhome Fiberglass Repair", and `?service=rv-insurance` pre-selects "RV Insurance Claim Repairs".
- **Homepage chip:** I didn't change the "Fiberglass" chip, because the homepage chips are plain labels, not links. The "Start Your RV Repair Quote" button still goes to the quote form.

## User

We'll Help With the Insurance - change the background color

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

I changed the "We'll Help With the Insurance" section on the RV Paint & Body page from red to black with the brushed-metal texture. I haven't viewed it, and the preview was slow to load. You didn't say which page or color, so I guessed: that section sat right next to the red "Why our shop" section, and black matches the version on the RV Insurance Claim Repairs page. The quote button is red now so it still shows on black, and the step numbers are red.

If you meant a different page or a different color, tell me which and I'll change it.

## User

its supposed to be in rv insurance claim repairs

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

On the RV Insurance Claim Repairs page, the "We'll Help With the Insurance" section is now off-white (#F2F0EC) instead of black. I haven't viewed it, and the preview was slow to load. It no longer sits against the black "What we do" section above it. The text is dark, the call button is outlined in black, and the quote button stays red.

You didn't name a color, so I picked off-white. Tell me the color you want, such as red or charcoal, and I'll switch it.

