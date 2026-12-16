# Luceli's XV: formal invitation website (handoff)

You're picking up a project that is already partly built. The family has **approved a design** (option 2, "Forest Marble Garden"). Your job is to build the **formal invitation website** in that design and ship it on the existing GitHub Pages repo.

Read this whole file before writing code. Anything marked **TBD** is not known yet: use a clearly marked placeholder and list it in your final summary, and never invent it.


## 0. Working with the connected repo

- You are connected to the GitHub repo `diegofraustooo/Luceli-Frausto-Quincenera-2027`. **The repo is the source of truth for what's live.** `site-current/` is a snapshot from Nov 19; if the repo's files differ, trust the repo and mention the difference.
- Put this handoff package in the repo under **`_handoff/`**. GitHub Pages (Jekyll) does not publish folders that start with `_`, so the brief, PDF and large PNGs won't be served on the public site. Never copy the PDF or design PNGs into the published site.
- Work on a branch and open a pull request, or commit to `main` only when the user says to. `main` is what guests see.

---

## 1. Event facts (confirmed)

| | |
|---|---|
| Celebrant | **Luceli Frausto**: her quinceañera ("Mis XV Años") |
| Hosts | Sr. & Sra. Frausto. Footer: "With love, The Frausto Family ♥" / "Con cariño, La Familia Frausto ♥" |
| Date | **Saturday, November 20, 2027, 5:00 PM** |
| Time zone | Arizona, `America/Phoenix`, which is **UTC-7 all year** (no daylight saving). ISO: `2027-11-20T17:00:00-07:00` |
| City | Chandler, Arizona |
| Dress code | Formal |
| Venue name and address | **TBD** |
| RSVP deadline | **TBD** |
| Contact phone for questions | **TBD** |
| Photos of Luceli | **TBD**. The approved design has no photo slot. Don't add one unless asked. |

---

## 2. Where things live

- **Hosting:** free GitHub Pages, repo `diegofraustooo/Luceli-Frausto-Quincenera-2027`, live at https://diegofraustooo.github.io/Luceli-Frausto-Quincenera-2027/
- **What's live now** (Phase 1, the save-the-date): `site-current/index.html`, plus `music.m4a`, `preview.jpg` and the two `.ics` files. It collects guests' **mailing addresses** into a Google Sheet. It works on the family's phones, so don't break it while building.
- **Custom domain:** wanted but **not bought yet**. The family floated "Luceli.XV.com", which isn't a valid single domain; something like `lucelixv.com` would be. When a domain exists, add a `CNAME` file and update every `og:url`, `og:image` and `twitter:image` to it.
- **Where the new invitation goes: ask before deciding.** Two options:
  - (a) Build it at `/invitation/` (e.g. `invitation/index.html`) and keep the save-the-date at the root until the formal invitations go out. This is safest; recommend it.
  - (b) Replace the root `index.html` when the family says the save-the-date phase is over.

---

## 3. The approved design: option 2 "Forest Marble Garden"

Files in `design/`:
- `option-2-cover.html`: **the approved cover screen as a standalone page.** It's authored at a fixed 390×845 (the iPhone 16 viewport) and scaled to the screen width. This is the visual source of truth.
- `option-2-art.svg`: the cover artwork alone (marble swirls, gold veins and flecks, flower corners), viewBox `0 0 390 845`, with no text. Reuse it as the hero background instead of redrawing.
- `option-2-cover.png` (1170×2535) and `option-2-phone-mockup.png`: renders for visual comparison.
- `option-2-canvas-source.dc.html`: the raw design-canvas file it came from. It needs the canvas runtime (`support.js`), so it won't open on its own. It's kept only for reference.

**Look:**
- Deep emerald ink-marbling with soft sage/mauve swirls and thin gold veins.
- Gold flecks scattered across the background.
- Blush, ivory and peach garden roses with baby's breath and eucalyptus in the top-right and bottom-left corners.
- Gold script name, airy spaced capitals for details, and an italic serif for the city.
- The mood is luxe, dramatic and romantic.

**Palette:**

| Role | Value |
|---|---|
| Background | radial gradient `#3B5C49` (center, at 50% 45%) → `#1B2E23` (80%) |
| Mid green | `#4E8A6C` |
| Gold | `#C9A24F` |
| Gold text gradient | `linear-gradient(180deg,#F3E0A6,#C9A24F 70%,#E9CF8B)` with `background-clip:text` |
| Light gold (small caps) | `#E3C98A` |
| Main light text | `#F2EBDD` |
| Soft text | `#CFE0D8` |
| Blush accent | `#E8B7C0` |

**Type** (all Google Fonts):

| Font | Used for | Cover sizes |
|---|---|---|
| **Great Vibes** | the name "Luceli" and big script headings | 96px on the cover, gold gradient |
| **Jost** 400/500 | uppercase labels and details | 11–12px, letter-spacing .16–.34em |
| **Cormorant Garamond** italic 400 | the city and soft lines | 19px |

The gold divider is two thin lines with a small diamond in the middle. It's an inline SVG in the cover file; reuse it.

**Rules for the build:**
- Mobile-first. The design is for phones (≈375–430px wide). On wide screens, center a phone-width column (max ≈480px) on the dark marble background rather than stretching the art.
- **Fixed color scheme:** no dark-mode/light-mode switching. Set `<meta name="color-scheme" content="only light">` and don't use `prefers-color-scheme` rules, so iOS dark mode can't recolor anything. Earlier the family wanted the save-the-date "always light mode, white background, black text". The approved invitation is intentionally dark emerald with light text. Follow the approved design, and keep every form and button high-contrast and easy to read.
- Keep the art's proportions; never squash `option-2-art.svg`. If a later section needs a background, use the same marble gradient and gold flecks, not new art styles.

---

## 4. What to build (the invitation)

Reuse what already works in `site-current/index.html`: it has the envelope intro, countdown, EN/ES toggle, music button, calendar links, form validation, spam protection and the Google Sheet POST logic. Restyle and extend it; don't rewrite from zero.

1. **Envelope opening.** A sealed envelope the guest taps to open, revealing the cover.
   - Phase 1's envelope is white with a wax seal, gold sparkles and gold/sage/pink/purple confetti.
   - Restyle it to the option 2 palette (emerald/ivory envelope, gold seal, gold and blush confetti).
   - The tap also starts the music. The flap must fully cover the card before it opens.
2. **Cover.** The approved cover (section 3), with name, date, time and city.
3. **Live countdown** to `2027-11-20T17:00:00-07:00` (days / hours / min / sec). After the time passes, show "Let's celebrate!" / "¡A celebrar!".
4. **Invitation text.** "Sr. & Sra. Frausto invite you to celebrate the quinceañera of their daughter Luceli". Have the wording **reviewed by the family**; the Spanish especially should be checked by a native speaker.
5. **Details.** Date, 5:00 PM, venue name and address (**TBD**), dress code "Formal", and a **Location** button opening Google/Apple Maps (address **TBD**).
6. **Add to calendar.** An Apple/Outlook `.ics` and a Google Calendar link.
   - The existing `.ics` files are **all-day** save-the-date events.
   - Make new ones for the invitation: timed, 5:00 PM start in `America/Phoenix` (use `DTSTART:20271120T000000Z`, which is 5 PM MST, or a TZID with a VTIMEZONE), a sensible end time (**TBD**; ask, or default to 11 PM), and the venue once known.
7. **RSVP form → Google Sheet.**
   - Fields: name (required), attending Yes / No (required), number of guests including themselves (1–N; the maximum per invitation is **TBD**, default 5), guest names (optional), phone (required, same validation as Phase 1), and a message to Luceli (optional).
   - After submitting, show a thank-you in the guest's language. A guest who already RSVP'd gets "We already have your RSVP".
   - Keep the Phase 1 spam protection: a hidden honeypot field, and a minimum 5 s between page load and submit (bots silently "succeed" and nothing is sent).
8. **EN / ES toggle.** Every string is in both languages, with the toggle always visible. The default follows the browser language. Store the choice in `localStorage` inside try/catch.
9. **Music.**
   - Background track `music.m4a` (Despacito, a guitar instrumental). It starts on the first tap and has a floating mute/unmute button.
   - It's fine if it's silent on phones in silent mode; don't fight that.
   - `.m4a` (AAC) is chosen for iPhone Safari compatibility.
10. **Footer.** "With love, The Frausto Family ♥" with a red heart.
11. **Link preview** for texting the link.
    - Replace `preview.jpg` with a new 1200×630 image in the option 2 style (marble, roses, gold "Luceli · XV", date).
    - Suggested `og:title`: "You're invited ♥ Luceli's XV"; the family should confirm it.
    - Set `og:description`, `og:image` (an absolute URL), `og:image:width`/`height`, and `twitter:card=summary_large_image`.

**Do not:**
- Show any Venmo handle or payment info. The family explicitly removed the donation section, and no handle may appear anywhere as text.
- Add any tracking or analytics.

---

## 5. Google Sheet / Apps Script contract

Phase 1 posts to this Apps Script web app (`INFO.sheetUrl` in `site-current/index.html`):

```
https://script.google.com/macros/s/AKfycbyrqSweJq4VGX-RqVOLx9FZKXP4jMnWBQdZFeaLpHfQi8G7H5R69cj2WLFv_t1MqQlO/exec
```

- **Request:** `POST` with header `Content-Type: text/plain;charset=utf-8` (plain text avoids a CORS preflight). The body is JSON. Phase 1 fields: `name, street1, street2, city, state, zip, country, phone, note, hp, t`.
- **If the fetch throws:** the page retries once with `mode:'no-cors'` and assumes success.
- **Response JSON:** `{"status":"ok"}`, `{"status":"duplicate"}` or `{"status":"error"}`.

**The Apps Script source is not in this package.** It lives in the family's Google account (Extensions → Apps Script on the Sheet). For RSVPs:
- Ask the user to paste the current script, then extend it:
  - Add a `type: "rsvp"` field to the payload.
  - Write RSVPs to a **separate sheet tab "RSVP"** with columns: Timestamp, Name, Attending, Guests, Guest names, Phone, Message, Language.
  - Treat a duplicate as the same normalized name + phone digits.
  - Keep the address flow working.
- The user must then **redeploy** the web app: Deploy → Manage deployments → Edit → New version. Pick "Anyone" access. The `/exec` URL stays the same when you edit the existing deployment.
- Give the user exact click-by-click steps; they are not a developer.

Pending from Phase 1: the script was going to be updated to save a Phone column. Confirm with the user whether that was done.

---

## 6. Must work on

- **iPhone Safari**, including **Private tabs**. Wrap every `localStorage`/`sessionStorage` access in try/catch, and keep everything working if storage throws.
- Messages-app in-app link opening, Android Chrome, and small screens (375px wide).
- It must also work on "mom's phone", an older iPhone. Avoid bleeding-edge CSS/JS without fallbacks; earlier bugs came from exactly this.
- A single static site with no build step required, so the family can upload files through the GitHub web UI. If you use a build, commit the built output too.

---

## 7. Before you call it done

- Run it locally and screenshot it at 390×844 and 375×667:
  - the envelope (closed and open)
  - the cover
  - the countdown
  - the RSVP form (empty, with errors, and success)
  - EN and ES
- Compare the cover against `design/option-2-cover.png`. They should look the same.
- Test a real RSVP submit against the Sheet once the script is redeployed, if the user can do that with you.
- Write the user a short list of:
  - the files to upload to GitHub, and where
  - the Apps Script steps
  - every **TBD** placeholder still in the page

---

## 8. Package contents

```
CLAUDE.md                         this brief
design/option-2-cover.html        approved cover, standalone (source of truth)
design/option-2-art.svg           cover artwork only, reusable background
design/option-2-cover.png         cover render, 1170x2535
design/option-2-phone-mockup.png  cover inside an iPhone 16 frame, as shown to the family
design/option-2-canvas-source.dc.html  raw design-canvas file (reference only)
site-current/index.html           live save-the-date site (Phase 1): reuse its JS
site-current/music.m4a            background music (AAC)
site-current/preview.jpg          current link-preview image (save-the-date; replace for the invitation)
site-current/Lucelis-XV.ics, Lucelis-XV-es.ics   current all-day save-the-date calendar files
reference/all-13-options-considered.pdf  every design option shown to the family; option 2 was chosen
```
