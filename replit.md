# Protea Salon Website

## Overview

Protea is a responsive, single-page salon website for Hair, Skin, and Nails services. Its visual direction follows the provided salon concepts: forest-green branding, warm ivory surfaces, editorial serif typography, natural greenery, and a calm local feel.

## Technology

- Semantic HTML, custom CSS, and vanilla JavaScript
- Python's built-in HTTP server for local preview
- Google Fonts for Cormorant Garamond and DM Sans
- Static files only; no build step or database

## Page Features

- Responsive header navigation with an accessible mobile menu
- Salon interior hero image and service request calls to action
- Hair, Skin, and Nails overview with service details
- About section, image gallery, visit information, and footer
- Request form with browser-side required-field validation
- Keyboard navigation support and reduced-motion styles

## Contact Form

The request form currently provides a local preview confirmation only. It is not connected to a booking inbox or backend; connect a scheduling service before accepting real appointment requests.

## Run and Deployment

- Development server: `python3 -m http.server 5000 --bind 0.0.0.0`
- Port 5000 is exposed as port 80
- No compilation or database setup is required

## Project Content

- `index.html` — page content and metadata
- `css/styles.css` — layout, colors, responsive rules, and motion preferences
- `js/main.js` — mobile navigation, request-form feedback, and current year
- `images/protea-salon-interior.jpg` — generated salon interior image
