---
name: Luxe Terminal
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#bbcabf'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#86948a'
  outline-variant: '#3c4a42'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#ffb95f'
  on-secondary: '#472a00'
  secondary-container: '#ee9800'
  on-secondary-container: '#5b3800'
  tertiary: '#b7c8e1'
  on-tertiary: '#213145'
  tertiary-container: '#94a4bd'
  on-tertiary-container: '#2a3a4f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-price:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  numeral-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '500'
    lineHeight: 44px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  gutter: 16px
  touch-target-min: 48px
  sidebar-width: 320px
---

## Brand & Style
The design system is engineered for high-end retail and hospitality environments where speed meets sophistication. The brand personality is **Premium, Efficient, and Innovative**, prioritizing a frictionless user experience that feels more like a concierge tool than a traditional cash register.

The visual style is a hybrid of **Modern Minimalism** and **Glassmorphism**. It utilizes deep, atmospheric layering to reduce eye strain during long shifts while maintaining a high-contrast aesthetic for critical transactional data. The interface evokes a sense of calm authority and precision through generous whitespace and a "digital-first" luxury feel.

## Colors
This design system defaults to a **Dark Mode** configuration to ensure the hardware blends seamlessly into upscale environments.

*   **Primary (Emerald Green):** Reserved for high-intent actions like "Complete Sale," "Pay Now," and success states.
*   **Secondary (Amber Gold):** Used for highlights, premium loyalty status indicators, or "Attention Required" soft warnings.
*   **Neutral (Slate & Charcoal):** Forms the structural foundation. `#0F172A` is the base canvas, while `#1E293B` defines elevated surfaces and containers.
*   **Functional Colors:** Use high-vibrancy reds only for critical errors to maintain the sophisticated palette.

## Typography
The typography system relies on **Plus Jakarta Sans** for its modern, geometric clarity and friendly terminals. 

- **Hierarchy:** Price points and totals must use `display-price` or `numeral-xl` for immediate legibility at arm's length.
- **Labels:** Use `label-caps` for secondary metadata (e.g., SKU numbers, timestamps) to provide contrast against primary body text.
- **Readability:** Maintain a high contrast ratio between text and the dark background. Body text should typically use a slightly off-white or light slate to prevent "halatting" (visual vibration).

## Layout & Spacing
The layout uses a **Fluid Grid** with fixed-width sidebars for checkout manifests.

- **Rhythm:** An 8px linear scale governs all spacing. Most components should utilize 16px (2x) or 24px (3x) for internal padding.
- **Touch Optimization:** As a POS system, all interactive elements must respect a minimum 48x48px touch target. 
- **Breakpoints:**
  - **Desktop (Tablet Landscape):** 12-column grid, sidebar fixed to the right.
  - **Tablet (Portrait):** 8-column grid, sidebar collapses into a bottom sheet or a full-width drawer.
  - **Handheld:** 4-column grid, focus on a single-item stream or scanning interface.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Tonal Layering** rather than traditional heavy shadows.

- **Surface 0:** `#0F172A` (Global background).
- **Surface 1:** `#1E293B` (Primary cards, navigation bars).
- **Surface 2:** A semi-transparent overlay (White at 5% opacity) with a 20px backdrop blur for modal dialogs and fly-out menus.
- **Shadows:** Use extremely soft, large-radius shadows (`blur: 40px, opacity: 0.3`) tinted with the primary color for active states to give the appearance of an under-glow.
- **Borders:** Use 1px "inner-glow" borders (White at 10% opacity) on cards to define edges against the dark background.

## Shapes
The shape language is overtly **Rounded**, signaling modern approachability and premium hardware integration.

- **Cards & Modals:** Use `rounded-xl` (24px) to create a soft, friendly frame for content.
- **Buttons & Inputs:** Use `rounded-lg` (16px) as the standard.
- **Selection Indicators:** Small pill shapes (full rounding) are used for active tab indicators or status chips.

## Components
- **Buttons:** Primary buttons use the Emerald Green background with dark slate text for maximum contrast. Secondary buttons use a ghost style with a subtle white border. Use a "press-in" scale animation (0.98x) for tactile feedback.
- **Input Fields:** Search and quantity inputs are dark-on-dark. Backgrounds use Surface 1, with a 2px Emerald border appearing only on focus.
- **Cards (Product Items):** Featuring a 1px subtle border and high-quality imagery. The price is always pinned to the top right in `label-caps`.
- **Chips:** Used for "In Stock," "Discount Applied," or "Member." These should have a low-opacity background tint of the status color (e.g., Emerald at 10% opacity for "In Stock").
- **Lists:** Transaction lists use alternating subtle row highlights or simple dividers with 4px vertical spacing between items for a "chunked" look.
- **Keypad:** A custom 12-key numeric interface with large, rounded-lg buttons and high-contrast typography for rapid data entry.