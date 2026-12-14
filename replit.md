# Protea Salon Website

## Overview

Protea is a responsive, single-page salon website for Hair, Skin, and Nails services. Its visual direction uses forest-green branding, warm ivory surfaces, editorial serif typography, and a calm local feel.

## Technology

- Semantic HTML, custom CSS, and vanilla JavaScript
- Python static-file server with no-cache headers for preview
- Google Fonts for Cormorant Garamond and DM Sans
- Static files only; no build step or database

## Page Features

- Responsive header navigation with an accessible mobile menu
- Full-screen editorial hero with Square booking calls to action
- Hair, Skin, and Nails overview with service details
- About section, image gallery, visit information, and footer
- Accessible overlay navigation, loading introduction, and reduced-motion support
- Book Now links to the Square Appointments booking page
- Native SMS links for Text Us contact
- Keyboard navigation support and reduced-motion styles

## Contact Form

The Book Now links open the salon's Square Appointments booking page in a new tab.

## Confirmed Salon Details

- Address: 417 N. Center Street, Durand, IL 61024 (linked to Google Maps)
- Hours: Tuesday–Saturday, 10 AM–6 PM
- Instagram: https://www.instagram.com/proteasalon/
- Text: 815-275-2128

## Run and Deployment

- Development server: `python3 server.py`
- Port 5000 is exposed as port 80
- No compilation or database setup is required

## Project Content

- `index.html` — page content and metadata
- `css/styles.css` — layout, colors, responsive rules, and motion preferences
- `js/main.js` — mobile navigation and current year
- The hero and gallery use abstract visual treatments until authentic Protea photos are supplied
