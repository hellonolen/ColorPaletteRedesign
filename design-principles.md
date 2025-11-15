# Design Principles - Theme Refactor Studio Baseline

This document defines the core design principles that:
1. Guide our own UI implementation
2. Are embedded into every theme prompt we generate

---

## A. Spacing & Layout Discipline

**Fixed spacing scale (px):** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64

**Rules:**
- Never use random padding or "eyeballed" spacing
- Use consistent grid: 12-column or 8-column
- Component padding should follow the scale
- Section gaps should use larger values (32, 48, 64)
- Inline spacing should use smaller values (4, 8, 12, 16)

---

## B. Color Hierarchy

**Structure:**
- 1 dominant brand color (primary actions, key UI elements)
- 1-2 support colors (secondary actions, accents, success/error states)
- 2 neutrals (light background + text system)

**Rules:**
- Don't use more than 3-4 colors total
- Avoid excessive gradients
- Use color purposefully, not decoratively
- Maintain sufficient contrast for accessibility

---

## C. Typography Rules

**Font families:** 1-2 maximum

**Size hierarchy (px):** 12 / 14 / 16 / 20 / 24 / 32 / 48

**Rules:**
- Body text: 14-16px
- Small text/labels: 12px
- Subheadings: 20-24px
- Headings: 32-48px
- Use clear weight hierarchy (400 for body, 500-600 for emphasis, 700 for headings)
- Line-height: 1.5-1.6 for body, 1.2-1.3 for headings

---

## D. Components, Not Screens

**Core components:**
- Cards
- Buttons
- Sheets
- Inputs
- Navbars
- Tables
- Modals
- List items
- Avatars

**Rules:**
- Build with reusable components
- Maintain consistency across all instances
- Don't invent new patterns for every screen
- Component variants should share base styles

---

## E. Visual Weight & Refinement

**Shadow system:**
- sm: subtle depth for cards
- md: moderate elevation for dropdowns
- lg: strong elevation for modals
- Don't over-use shadows

**Border radius system (px):** 4 / 8 / 12 / 16 / 24

**Rules:**
- Reduce bulkiness: generous whitespace, restrained decoration
- Avoid excessive visual effects (gradients, shadows, borders)
- Let content breathe
- Use restraint and hierarchy over decoration

---

## F. Design References

Study these products for pattern recognition:
1. Linear
2. Notion
3. Superhuman
4. Cron
5. Arc Browser
6. Vercel
7. Stripe
8. Retool
9. Tana
10. Craft.co

**What to observe:**
- Spacing consistency
- Shadow usage
- Typography hierarchy
- Border treatment
- Component reuse
- Color restraint

---

## Implementation Notes

**For our own UI:**
- Follow these principles strictly
- Reduce current bulkiness by 30%
- Use spacing scale consistently
- Limit color usage
- Refine typography

**For generated prompts:**
- Embed these rules into every theme prompt
- Make spacing scale explicit
- Define color hierarchy clearly
- Specify typography system
- Emphasize component consistency
