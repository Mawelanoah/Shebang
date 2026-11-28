# Nails by Shebang – Website

Live: https://mawelanoah.github.io/Shebang/

Premium static website for Nails by Shebang (Tshehlwaneng, Mashengwaneng).

## Features

- Interactive services & exact prices (clickable options → booking form)
- Clear **Confirm Booking Request** button with summary
- WhatsApp booking (066 527 8180)
- Image **placeholders** ready for your photos
- Gallery with filters + lightbox
- Customer reviews (device-local demo)
- FAQ accordion
- Shebang Beauty Assistant (rule-based FAQ chat)
- Loyalty info section
- Fully responsive

## Uploading your photographs

Place files here (same names):

| Path | Use |
|------|-----|
| `assets/images/home/home-hero.jpg` | Homepage hero |
| `assets/images/about/about-us.jpg` | About section |
| `assets/images/services/plain-set.jpg` | Plain Set card |
| `assets/images/services/design-set.jpg` | Design Set card |
| `assets/images/services/pedicure.jpg` | Pedicure card |
| `assets/images/services/buff-shine.jpg` | Buff & Shine card |
| `assets/images/gallery/nail-gallery-1.jpg` … `nail-gallery-6.jpg` | Gallery |

The site auto-loads images when the file exists at that path. No code change needed.

## Prices (do not change without owner approval)

- **Plain Set:** Short R120 · Medium R150 · Long R180
- **Design Set:** Short R200 · Medium R250 · Long R300
- **Pedicure:** Plain R120 · French R150
- **Buff and Shine:** Plain R50 · Design R100 · Soak Off R80

## Phase 2 (needs backend)

- Permanent reviews & verified-only reviews
- Real AI assistant (no API keys in frontend)
- Owner dashboard (login, accept/reject bookings, gallery upload, prices)
- Loyalty tracking

Suggested: Supabase auth + database.

## Tech

HTML5, CSS3, Vanilla JS. GitHub Pages. No build step.
