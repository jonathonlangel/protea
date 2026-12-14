---
name: Full-page loading overlays
description: Keep the splash background covering a full document while its wordmark stays centered in the visible viewport.
---

When the preview screenshot has dark bands above or below a differently colored splash band, a fixed overlay may cover only the iframe viewport while a full-page capture extends farther. Keep an absolute, document-height background layer under a separate fixed viewport curtain. Make the document layer transparent when loading ends; the curtain can then slide upward without shrinking the background to viewport height.

**Why:** the user confirmed the viewport-only overlay left visible bands and the full-document overlay fixed the issue.

**How to apply:** For this static Replit site’s intro, position the body during loading, stretch the backing layer across it, and animate only the fixed curtain; verify viewport and full-page screenshots.
