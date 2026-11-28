# Nails by Shebang – Premium Nail Salon Website

A complete, professional, mobile-first website for **Nails by Shebang**, a nail salon based in Tshehlwaneng, Mashengwaneng, South Africa.

Built with pure HTML5, CSS3 and vanilla JavaScript. Ready for free hosting on **GitHub Pages**.

---

## Features

- Elegant burgundy & blush pink luxury design
- Fully responsive (tested for 320px–desktop)
- Smooth mobile hamburger navigation
- Interactive service cards with exact prices
- Service detail modal with option selection
- Functional appointment booking form
- Automatic price calculation based on service + option
- Form validation (required fields, no past dates)
- WhatsApp booking integration with pre-filled messages
- Floating WhatsApp button
- Image gallery with lightbox (prev/next)
- SEO metadata & Open Graph tags
- Accessible form labels and ARIA attributes
- Subtle animations that respect `prefers-reduced-motion`
- Ready for future Supabase / owner dashboard integration

---

## Business Information (as used)

| Detail | Value |
|--------|-------|
| Business name | Nails by Shebang |
| Tagline | Beautiful nails. Beautiful confidence. |
| WhatsApp | 066 527 8180 |
| International | +27 66 527 8180 |
| WhatsApp link | https://wa.me/27665278180 |
| Location | Tshehlwaneng, Mashengwaneng |
| Currency | South African Rand (ZAR) |

### Services & Prices

**Plain Set**  
- Short – R120  
- Medium – R150  
- Long – R180  

**Design Set**  
- Short – R200  
- Medium – R250  
- Long – R300  

**Pedicure**  
- Plain – R120  
- French – R150  

**Buff and Shine**  
- Plain – R50  
- Design – R100  
- Soak Off – R80  

---

## Project Structure

```
nails-by-shebang/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── hero-nails.jpg
│   │   ├── about-nails.jpg
│   │   ├── service-*.jpg
│   │   └── gallery*.jpg
│   └── icons/
├── README.md
```

---

## How to Run Locally

1. Download or clone this repository.
2. Open `index.html` in any modern browser  
   **or** use a local server (recommended):

```bash
# Using Python
python -m http.server 8000

# Using Node (npx)
npx serve .
```

3. Visit `http://localhost:8000`

---

## Deploy to GitHub Pages (Free)

### Option A – New repository

1. Create a new GitHub repository (e.g. `nails-by-shebang`).
2. Upload all project files to the root of the repository  
   (or into a folder if you prefer).
3. Go to **Settings → Pages**.
4. Under **Source**, select **Deploy from a branch**.
5. Choose branch `main` (or `master`) and folder `/ (root)`.
6. Click **Save**.
7. After a minute or two your site will be live at:  
   `https://YOUR-USERNAME.github.io/nails-by-shebang/`

### Option B – Existing repository / subfolder

If the site lives in a subfolder of an existing repo, set the base path correctly or use a custom domain.

### Custom domain (optional)

In repository Settings → Pages you can add a custom domain.

---

## Replacing Images

All images are currently representative stock photographs from Unsplash (free for commercial use).  

**Important:** Do not present stock photos as the owner’s actual work. Replace them with real photographs of Nails by Shebang’s nail designs as soon as possible.

Suggested replacements:

| File | Recommended content |
|------|---------------------|
| `hero-nails.jpg` | High-quality close-up of burgundy acrylic nails |
| `about-nails.jpg` | Elegant manicure (French or soft pink) |
| `service-plain.jpg` | Plain set examples |
| `service-design.jpg` | Design set / nail art |
| `service-pedi.jpg` | Pedicure |
| `service-buff.jpg` | Buff & shine / natural nails |
| `gallery1–6.jpg` | Variety of real client work |

Keep file names the same or update the `src` attributes in `index.html`.

---

## WhatsApp Booking Flow

1. Customer fills the form (or selects a service from a card).
2. Form is validated.
3. A summary is shown.
4. On submit, a professional message is generated and WhatsApp opens with the business number pre-filled.
5. Customer sends the message.
6. Clear disclaimer: this is a **request**, not an automatic confirmation.

No backend or database is required for Phase 1.

---

## Future Phase 2 Ideas

The code is structured so these can be added later without a full rewrite:

- Owner login + private dashboard
- Supabase authentication & database
- Booking request management (approve / reject)
- Available slot management
- Gallery photo upload / delete
- Price management
- Customer reviews
- Notifications

---

## Mobile Testing Checklist

Test on real devices or browser DevTools at these widths:

- [ ] 320px (small phones)
- [ ] 360px / 375px / 390px / 414px
- [ ] Tablet (768px)
- [ ] Desktop (1024px+)

Check:

- [ ] No horizontal scrolling
- [ ] Hamburger menu opens / closes smoothly
- [ ] All navigation links work
- [ ] Service cards stack cleanly
- [ ] Prices are correct and clickable
- [ ] Modal opens and options work
- [ ] Booking form is usable with one hand
- [ ] Date cannot be in the past
- [ ] WhatsApp links open correctly
- [ ] Gallery lightbox works (swipe / arrows / close)
- [ ] Floating WhatsApp button is reachable
- [ ] Footer links work
- [ ] Text is readable and not cut off

---

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge – last 2 versions).  
No Internet Explorer support required.

---

## Credits

- Design & development: Custom build for Nails by Shebang
- Typography: Cormorant Garamond + Outfit (Google Fonts)
- Icons: Inline SVG
- Temporary images: Unsplash (replace with real work)

---

## Licence

This website code is provided for the exclusive use of Nails by Shebang.  
Images should be replaced with original photographs before public promotion.

---

**Beautiful nails. Beautiful confidence.**
