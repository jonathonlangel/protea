---
name: Full-page loading overlays
description: Keep the splash background covering a full document while its wordmark stays centered in the visible viewport.
---

When the preview screenshot has dark bands above or below a differently colored splash band, a fixed overlay may cover only the iframe viewport while a full-page capture extends farther. Keep a body-level, document-height background behind a separate fixed viewport curtain. The curtain can then slide upward without making the full-document background shrink to viewport height.

**Why:** the user confirmed the viewport-only overlay left visible bands and the full-document overlay fixed the issue.

**How to apply:** For this static Replit site’s intro, keep the body-level background active during loading and animate only the fixed curtain; verify both viewport and full-page screenshots.
