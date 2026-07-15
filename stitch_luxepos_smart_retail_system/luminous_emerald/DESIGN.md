---
name: Luminous Emerald
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#3c4a42'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#6c7a71'
  outline-variant: '#bbcabf'
  surface-tint: '#006c49'
  primary: '#006c49'
  on-primary: '#ffffff'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#4edea3'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#5c5f61'
  on-tertiary: '#ffffff'
  tertiary-container: '#a0a3a5'
  on-tertiary-container: '#36393b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  display:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

The design system embodies a "Modern Executive" aesthetic, prioritizing clarity, precision, and a sense of calm authority. It targets professional environments where high information density must coexist with visual breathing room. 

The style is **Minimalist-Modern** with a focus on high-contrast readability. By utilizing a clean light-mode foundation, the interface evokes a feeling of transparency and efficiency. The emotional response is intended to be one of "effortless control"—where the UI recedes into the background to let the content shine, punctuated only by sophisticated emerald accents that guide the user's attention.

## Colors

This design system utilizes a high-contrast light palette to maximize legibility and professional appeal. 

- **Primary (Emerald):** Used sparingly for primary actions, success states, and key brand identifiers. It represents growth and precision.
- **Surface Strategy:** The main canvas is pure `#ffffff` to maintain a "luxury paper" feel. Sidebar and secondary containers utilize `#f8fafc` to create subtle structural differentiation without heavy borders.
- **Typography Contrast:** The main text color `#1e293b` (Slate 800) provides a softer, more sophisticated alternative to pure black while maintaining AA+ accessibility.

## Typography

The typographic hierarchy is built on a "Swiss-style" foundation. 

- **Headlines:** Uses **Hanken Grotesk** for a sharp, contemporary feel. Its precise geometry conveys a sense of modern engineering and high-end design.
- **Body:** **Inter** is the workhorse here, chosen for its exceptional legibility in light-mode environments and its neutral, systematic character.
- **Labels/Technical Info:** **JetBrains Mono** is used for metadata, status labels, and small captions to inject a "precise" and "technical" vibe, reinforcing the feeling of a professional tool.

## Layout & Spacing

The design system follows an **8px linear scale** for consistent rhythm. 

- **Grid:** A 12-column fluid grid system is preferred for the main content area, with a maximum width of 1280px to prevent excessive line lengths on wide monitors.
- **Margins:** Desktop views use 48px external margins, while mobile scales down to 16px.
- **Internal Spacing:** Components use a "loose" spacing model (e.g., 24px padding inside cards) to create an airy, premium feel. Whitespace is treated as a functional element to group related content.

## Elevation & Depth

To maintain a clean, light-mode aesthetic, depth is achieved through **Tonal Layering** and **Soft Ambient Shadows** rather than heavy borders.

1.  **Level 0 (Base):** The main background (`#ffffff`).
2.  **Level 1 (Subtle Containers):** Elements like sidebars or non-interactive panels use `#f8fafc`.
3.  **Level 2 (Interactive Cards):** White surfaces with a very soft, diffused shadow (`rgba(15, 23, 42, 0.05)` with a 12px blur).
4.  **Level 3 (Modals/Dropdowns):** Higher contrast shadows with a slight emerald tint to the ambient glow to link back to the brand color.

Avoid using solid 1px borders unless separating content within the same tonal layer; in those cases, use a very light `#e2e8f0` stroke.

## Shapes

The shape language is "Calculated Softness." 

- **Primary Radius:** 0.5rem (8px) is the standard for cards and buttons, striking a balance between friendly and professional.
- **Sub-components:** Small elements like tags or inputs use a slightly tighter radius, while large sections or "hero" containers can scale up to 1rem (16px) to soften the overall visual impact of the page.

## Components

- **Buttons:** Primary buttons use a solid Emerald (`#10b981`) background with white text. Secondary buttons are ghost-style with a light slate border or a subtle gray background.
- **Cards:** Pure white background, 8px corner radius, and the Level 2 shadow defined in the Elevation section. No border.
- **Input Fields:** Use a subtle `#f1f5f9` background with a 1px border that turns Emerald on focus. Placeholder text should be `#94a3b8`.
- **Sidebar:** Use the `#f8fafc` background to differentiate from the main workspace. Active navigation items are indicated by an Emerald vertical pill on the left and a subtle text weight increase.
- **Navigation:** Top navigation remains white and uses a bottom border of 1px `#f1f5f9` for separation from the content.
- **Chips/Badges:** Use a light Emerald tint (10% opacity) for the background with dark Emerald text to maintain high contrast without being visually heavy.