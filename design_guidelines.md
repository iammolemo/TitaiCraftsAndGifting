# Corporate Gift Solutions - "Old Money" Design Guidelines

## Design Approach
**Reference-Based**: Drawing from heritage luxury brands (Rolex, Cartier, Burberry) with corporate sophistication. Emphasizes understated elegance, timeless presentation, and refined restraint characteristic of "old money" aesthetics.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Olive Green: 85 25% 35% (primary brand, buttons, accents)
- Rich Black: 0 0% 12% (text, backgrounds)
- Cream White: 40 20% 96% (backgrounds, contrast)
- Champagne Gold: 45 65% 55% (premium accents, borders)

**Usage Rules:**
- Hero: Deep black background with subtle olive gradient overlay
- Package cards: Cream backgrounds with gold accent borders
- CTAs: Olive green primary, gold for premium tier emphasis
- Text: Rich black on cream, cream on black backgrounds

### B. Typography

**Hierarchy:**
- Display (Cinzel): Hero headlines (56-72px), section titles (36-48px), package tier names (32px)
- Serif (Playfair Display): Subheadlines (24-32px), feature descriptions, testimonials (18-20px)
- Sans-serif (Inter): Body text (16-18px), buttons, form labels (14-16px), micro-copy (12-14px)

**Weight Distribution:**
- Cinzel: Regular (400) for elegance, Medium (500) for emphasis
- Playfair: Regular (400) body, Semibold (600) highlights
- Inter: Regular (400) text, Medium (500) buttons, Semibold (600) navigation

### C. Layout System

**Spacing Primitives:** Tailwind units 4, 6, 8, 12, 16, 20, 24
- Section padding: py-20 lg:py-32
- Component spacing: gap-8 to gap-12
- Card padding: p-8 to p-12
- Micro-spacing: 4-6 units

**Container Strategy:**
- Full-width hero: w-full with max-w-7xl centered content
- Content sections: max-w-6xl
- Package comparison: max-w-7xl grid layout

### D. Component Library

**Navigation:**
- Fixed header with cream background, subtle shadow
- Logo left, navigation center (About, Packages, Process, Contact)
- CTA button right (olive green, gold hover state)
- Height: 80px desktop, 64px mobile

**Hero Section (80vh):**
- Full-width background image with dark overlay (opacity-60)
- Centered content: Cinzel headline, Playfair subheadline, dual CTAs
- Subtle scroll indicator with gold accent
- Trust badge strip below (e.g., "Trusted by 500+ Corporations")

**Package Tier Cards:**
- Three-column grid (lg:grid-cols-3, md:grid-cols-1)
- Cream backgrounds with 2px gold border on hover
- Executive tier: Subtle gold background tint (45 65% 98%)
- Card structure: Tier name (Cinzel), price (Playfair Display large), feature list (Inter), CTA button
- Each card: min-h-[500px] with balanced vertical spacing

**Features Section:**
- Two-column asymmetric layout (60/40 split)
- Left: Large feature image with gold frame effect
- Right: Stacked feature items with gold icons, Playfair headings, Inter descriptions
- Alternating layout per feature group

**Process Timeline:**
- Horizontal timeline with 4 steps
- Gold connecting line between nodes
- Circular numbered badges (olive background)
- Cinzel step titles, Inter descriptions

**Testimonial Carousel:**
- Single testimonial focus with elegant quotation marks (gold)
- Company logo placement
- Client name and title in Playfair
- Subtle navigation dots (gold active state)

**Contact Form:**
- Two-column layout (form 60%, info sidebar 40%)
- Cream form background on black section
- Gold focus states on inputs
- Olive submit button

**Footer:**
- Three-column grid (Company, Services, Contact)
- Black background with gold divider line
- Social icons (gold on hover)
- Copyright and trust badges

### E. Animations

**Minimal, Purposeful Interactions:**
- Subtle hover scale (1.02) on package cards
- Fade-up on scroll for section content (stagger by 100ms)
- Gold underline expansion on navigation hover
- Button hover: slight shadow depth increase

## Images

**Hero Image:** 
Full-width, high-quality photograph of elegantly wrapped corporate gift (black and gold wrapping, silk ribbon) on marble surface. Professional lighting, shallow depth of field. Should convey luxury and sophistication. Image overlay: dark gradient (black to transparent, opacity-60).

**Feature Section Images (3):**
1. Close-up of gift package contents artfully arranged
2. Corporate boardroom gift presentation scene
3. Detail shot of premium materials/craftsmanship

**Package Tier Thumbnails:**
Product photography of each tier's signature item on cream background with soft shadow.

**Trust Indicators:**
Grayscale company logos of corporate clients (if available).

**Image Treatment:** All images have subtle gold border (1px) where appropriate. Use sharp, professional photography with muted color grading to complement palette.

## Quality Standards

- Maintain generous whitespace (never cramped)
- Consistent 8-12 unit vertical rhythm
- Gold accents used sparingly (5-10% of visual weight)
- Type hierarchy enforced strictly
- All interactive elements have clear hover states
- Mobile: Single column stack, maintain elegance at smaller sizes
- Sections: Hero, Trust Bar, Package Tiers, Features (2), Process, Testimonials, CTA, Contact, Footer (9 comprehensive sections)