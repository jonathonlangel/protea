---
name: Full-page loading overlays
description: Keep the splash background covering a full document while its wordmark stays centered in the visible viewport.
---

When the preview screenshot has dark bands above or below a differently colored splash band, a fixed overlay may cover only the iframe viewport while a full-page capture extends farther. During loading, make the body the containing block and stretch the background overlay across its document height. Keep the logo/progress group fixed to the viewport center, and remove loading styles when the intro finishes.

**Why:** the user confirmed the viewport-only overlay left visible bands and the full-document overlay fixed the issue.

**How to apply:** For this static Replit site’s intro, verify both the viewport and a full-page capture; a viewport-only screenshot can hide document-height gaps.
