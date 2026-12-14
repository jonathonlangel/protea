---
name: Full-page loading overlays
description: Keep the splash background covering a full document while its wordmark stays centered in the visible viewport.
---

When the preview screenshot shows black areas around a differently colored loading band, make the loading-state `html` and `body` backgrounds match the curtain and explicitly fix the body to the viewport. Keep the separate curtain fixed for its upward slide, then remove the temporary body positioning after the transition.

**Why:** the user confirmed the viewport-only overlay left visible bands and the full-document overlay fixed the issue.

**How to apply:** For this static Replit site’s intro, verify the background at the same viewport size as the user's preview; local full-page captures alone do not prove how the embedded viewport renders.
