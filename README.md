# Nails by Shebang – Customer Website

**Live:** https://mawelanoah.github.io/Shebang/

Premium static site for Nails by Shebang (Tshehlwaneng, Mashengwaneng).

## What’s included

- December festive banner (easy to remove after holidays)
- Real nail photography (Unsplash CDN)
- Interactive services & exact prices
- Clear **Confirm Booking Request** → WhatsApp
- Gallery with filters + lightbox
- Reviews (device demo until Supabase)
- FAQ + Shebang Beauty Assistant (rule-based)
- Mobile-first layout + floating Book button
- Owner dashboard shell + SQL for Phase 2

## Prices (do not change without permission)

| Service | Options |
|---------|---------|
| Plain Set | Short R120 · Medium R150 · Long R180 |
| Design Set | Short R200 · Medium R250 · Long R300 |
| Pedicure | Plain R120 · French R150 |
| Buff and Shine | Plain R50 · Design R100 · Soak Off R80 |

## WhatsApp

066 527 8180 → https://wa.me/27665278180

## Remove December theme

Delete or hide the element `#festive-banner` in `index.html`, and remove the `.festive-banner` CSS if desired.

## Phase 2 – Supabase

1. Create a project at https://supabase.com  
2. Run `supabase/schema.sql` in the SQL Editor  
3. Create an owner user under Authentication  
4. Wire the anon key (not service role) into a private config  
5. Expand `owner/index.html` to list/update bookings  

Until then, all bookings work via WhatsApp.

## Tech

HTML5 · CSS3 · Vanilla JS · GitHub Pages · No build step
