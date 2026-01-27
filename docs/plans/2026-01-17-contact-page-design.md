# Contact Page Design

## Overview

Replace the mailto link in navigation with a proper `/contact` page that includes information about the project creator and links to contact/open source resources.

## Page Structure

### About Section

**Heading:** About & Contact

**Content:**

1. **Creator & Academic Context**
   - Fabian Morón Zirfas
   - Master's thesis in Speculative Software Design
   - FH Potsdam, supervised by Professor Reto Wettach

2. **Motivation**
   - Privacy-first health journaling exploration
   - On-device AI approach
   - Contrast with existing cloud-based symptom trackers

3. **Acknowledgments**
   - Fellow students in Interface Design program
   - Chronic illness community research participants

### Links Section

**Heading:** Get in Touch / Open Source

- Email: flarelines@inpyjamas.dev (mailto link)
- GitHub repositories:
  - App: https://github.com/ff6347/flarelines
  - Website: https://github.com/ff6347/flarelines-site
  - ML: https://github.com/ff6347/flarelines-ml
- Huggingface: https://huggingface.co/ff6347/flarelines-diary-scorer

## File Changes

1. **Create `src/pages/contact.astro`**
   - Uses existing Layout.astro wrapper
   - Matches styling patterns from other pages
   - Uses `<mark>` tags for key terms

2. **Update `src/components/Nav.astro`**
   - Change href from `mailto:flarelines@inpyjamas.dev` to `/contact`

## Content Copy

```
Flarelines is created by Fabian Morón Zirfas as part of a master's thesis in
Speculative Software Design at the University of Applied Sciences Potsdam
(FH Potsdam), supervised by Professor Reto Wettach.

The project explores what privacy-first health journaling could look like
when AI runs entirely on your device. Existing symptom trackers often require
cloud accounts, collect data, or feel clinical. Flarelines asks: what if the
tool trusted you with your own data?

This work wouldn't exist without the support of fellow students in the
Interface Design program and the broader chronic illness community who shared
their experiences during research.
```

## Technical Notes

- No new dependencies required
- No form service needed (email displayed as mailto link)
- Reuses existing CSS patterns
