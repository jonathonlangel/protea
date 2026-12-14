---
name: Full-page loading overlays
description: Keep the splash background covering a full document while its wordmark stays centered in the visible viewport.
---

When the preview shows black areas around a loading band, make the loading-state `html` and `body` backgrounds match the loader, fix the body to the viewport, and slide the full-screen intro layer rather than making it transparent mid-transition. Remove the temporary body positioning after the slide.

**Why:** the user confirmed the viewport-only overlay left visible bands and the full-document overlay fixed the issue.

**How to apply:** For this static Replit site’s intro, verify the background at the same viewport size as the user's preview; a screenshot of the initial loader does not verify its exit transition.
