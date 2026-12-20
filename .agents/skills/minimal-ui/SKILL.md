---
name: minimal-ui
description: >-
  Enforce an anti-slop dark-and-red minimalist UI with zero non-application
  titles, subtitles, taglines, or decorative filler. Read and apply
  automatically on every UI, page, layout, or component task.
---

# Minimal UI (Anti-Slop)

Keep every interface focused strictly on the application itself. Never add
AI-generated marketing copy, decorative headings, or filler labels.

## Hard Rules

1. **No non-application titles or subtitles**
   - Do not add hero subtitles, taglines, eyebrow labels, section blurbs,
     explanatory paragraphs, or decorative status pills/badges (for example,
     `"Flowfield"`, `"Welcome to..."`, `"Explore..."`, `"Built with..."`).
   - Only render titles that are the application name itself (`KafkaLab`) or
     labels required by actual working UI controls.

2. **Dark & red visual system**
   - Background: deep dark (`#09090b`).
   - Primary words and accents: crisp red (`#ef4444` / `#f87171` / `#dc2626`).
   - Hairline borders: subtle dark/red opacity (`rgba(239, 68, 68, 0.16)` or
     `rgba(255, 255, 255, 0.08)`).

3. **Simplicity first**
   - Avoid unnecessary wrapper cards, backdrop pills around bare headings, or
     extra chrome that adds no functional value.
   - Preserve keyboard focus-visible indicators and `prefers-reduced-motion`
     support.

## Verification

Before finishing any UI change, inspect the JSX and rendered text to confirm:
- Zero subtitles, taglines, or non-application titles exist.
- All text and accents follow the dark background + red typography theme.
