# Clean Sweep Junk Removal Website

## Overview

This is a professional website for Clean Sweep Junk Removal, a comprehensive junk removal service company. The website features modern design, comprehensive service listings, quote request functionality, and conversion-focused elements. Built as a single-page application using vanilla HTML, CSS, and JavaScript.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built with vanilla HTML5, CSS3, and ES6+ JavaScript
- **Static Hosting**: Configured to run on Python's built-in HTTP server for development
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox layouts
- **Component-Based CSS**: Organized using BEM methodology and CSS custom properties

### Technology Stack
- **HTML5**: Semantic markup with proper meta tags and accessibility features
- **CSS3**: Custom properties (CSS variables), Grid, Flexbox, and modern CSS features
- **JavaScript ES6+**: Modular code with classes for navigation and form handling
- **Python HTTP Server**: Development server for static file serving
- **Google Fonts**: Poppins font family for typography
- **Font Awesome**: Icon library for UI elements

## Key Components

### 1. Navigation System
- **Mobile-responsive navigation** with hamburger menu
- **Smooth scrolling** between sections
- **Active link highlighting** based on scroll position
- **Sticky header** with background changes on scroll

### 2. Color System
- **Primary Colors**: Professional blue (#2563eb) for trust and reliability
- **Secondary Colors**: Success green (#059669) for eco-friendly messaging
- **Accent Colors**: Warning orange (#f59e0b) for call-to-action elements
- **Neutral Colors**: Gray scale from light (#f9fafb) to dark (#111827)

### 3. Typography System
- **Font Family**: Poppins (Google Fonts)
- **Font Scales**: Responsive typography using CSS custom properties
- **Font Weights**: Light (300) to Bold (700) range

### 4. Layout Structure
- **Header**: Logo, navigation, and prominent phone number
- **Hero Section**: Compelling headline with trust indicators and dual CTAs
- **Services Section**: 8 comprehensive service categories
- **Process Section**: 4-step process explanation
- **Pricing Section**: Transparent pricing tiers with guarantee
- **Quote Form Section**: Comprehensive quote request form with instant estimates
- **About Section**: Company story, values, and statistics
- **Testimonials Section**: Customer reviews with star ratings
- **Contact Section**: Multiple contact methods and simple contact form
- **Footer**: Company information, service links, and trust badges

## Data Flow

### Client-Side Navigation
1. User clicks navigation link
2. JavaScript prevents default behavior
3. Smooth scroll to target section
4. Active link state updates
5. Mobile menu closes (if open)

### Form Handling
1. User fills quote request or contact form
2. JavaScript validates input with real-time feedback
3. Quote form provides instant estimates based on volume selection
4. Form data processed client-side with loading states
5. Success/error feedback displayed with appropriate messaging
6. Form reset on successful submission

### Responsive Behavior
1. CSS media queries detect screen size
2. Layout adjusts using Grid/Flexbox
3. Navigation switches to mobile menu
4. Typography scales appropriately

## External Dependencies

### CDN Resources
- **Google Fonts**: Poppins font family
- **Font Awesome**: Icon library (v6.4.0)

### Development Dependencies
- **Python 3.11**: HTTP server for development
- **Node.js 20**: Available for potential future enhancements

## Deployment Strategy

### Current Setup
- **Development Server**: Python HTTP server on port 5000
- **Static Files**: All assets served directly
- **No Build Process**: Direct file serving without compilation

### Deployment Configuration
- **Port Mapping**: Internal port 5000 maps to external port 80
- **Static Hosting**: Suitable for any static hosting provider
- **No Database**: Purely client-side application

### Future Considerations
- **CDN Integration**: For optimized asset delivery
- **Image Optimization**: When actual images are added
- **Form Backend**: For contact form processing
- **Analytics Integration**: For visitor tracking

## User Preferences

Preferred communication style: Simple, everyday language.

## Changelog

## Recent Changes

- June 18, 2025: Successfully replaced hair salon website with comprehensive junk removal company website
  - Built complete business website with 8 service categories
  - Moved quote form to hero section and simplified to essential fields only
  - Streamlined form to just name, phone, service type, and description
  - Added transparent pricing section with 3 tiers
  - Created 4-step process explanation
  - Included customer testimonials and trust indicators
  - Built responsive design optimized for conversions
  - Added professional color scheme and modern UI elements

Changelog:
- June 18, 2025. Initial setup
- June 18, 2025. Complete replacement with junk removal website