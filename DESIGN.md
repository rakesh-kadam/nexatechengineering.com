# Nexatech Engineering Website - Design System

## 1. Typography
- **Primary/Headline Font:** Space Grotesk
- **Body Font:** Inter
- **Label Font:** Inter

## 2. Color Palette (Dark Mode)

### Core Theme Overrides
- **Primary:** `#0091FF`
- **Secondary:** `#8E9AAF`
- **Tertiary:** `#FF6B00`
- **Neutral:** `#1A1C1E`

### Semantic Named Colors
- **Background:** `#121416`
- **Surface:** `#121416`
- **Surface Container Low:** `#1a1c1e`
- **Surface Container Highest:** `#333537`
- **Primary Accent (Precision Blue):** `#a3c9ff`
- **On Primary:** `#00315d`
- **Secondary Accent:** `#bbc7dd`
- **Tertiary Accent (Technical Orange):** `#ffb693`
- **Outline / Ghost Border:** `#8b90a0`
- **Error:** `#ffb4ab`

---

## 3. Engineering Precision: The Design System Documentation

### Overview & Creative North Star
**Creative North Star: "The Digital Blueprint"**

This design system is not a set of templates; it is a high-precision instrument. To design for Nexatech Engineering is to mirror the exactitude of advanced manufacturing. We move away from the "soft" web of rounded corners and generic shadows toward a **High-End Editorial** aesthetic that feels like a cross between a luxury technical journal and a high-tech CAD interface.

The "Digital Blueprint" aesthetic breaks the rigid, "boxed-in" layout of standard industrial sites by utilizing **intentional asymmetry** and **overlapping technical layers**. We use large-scale typography and micron-accurate spacing to convey authority. The goal is to make the user feel like they are looking through a high-powered lens at a master-engineered machine.

### Tonal Architecture
The palette is rooted in deep, industrial slates and metallic tones, punctuated by high-vis technical accents.

*   **Primary (Precision Blue):** `#a3c9ff` — Used for active states and critical data paths.
*   **Tertiary (Technical Orange):** `#ffb693` — Reserved for high-alert interactions or "Action Required" manufacturing states.
*   **Neutral (Deep Slate):** `#121416` (`surface`) — Our foundation, providing a "dark-room" environment for data to shine.

### The "No-Line" Rule
Standard UI relies on borders to separate content. **We do not.** Use of 1px solid borders for sectioning is strictly prohibited. Boundaries must be defined through:
1.  **Background Shifts:** Transitioning from `surface_container_low` to `surface_container_highest`.
2.  **Negative Space:** Using the spacing scale to create clear optical separations.

### Surface Hierarchy & Nesting
Treat the UI as a physical assembly. Each layer should feel like a machined component:
*   **Base:** `surface_dim` (#121416)
*   **Level 1 (Substrate):** `surface_container_low` (#1a1c1e)
*   **Level 2 (Component):** `surface_container_highest` (#333537)
Nested containers should always move toward a higher brightness/elevation to guide the eye toward the "active" component.

### The "Glass & Gradient" Rule
To avoid a flat, "dead" industrial look, use **Glassmorphism** for floating overlays (e.g., technical specs, tooltips). Use `surface_variant` at 60% opacity with a `20px` backdrop-blur. For hero sections, apply a subtle linear gradient from `primary` to `primary_container` to simulate the sheen of brushed titanium.

### Typography: The Voice of Rigor
The typography pairing reflects the duality of engineering: the structure of the machine and the clarity of the documentation.

*   **Headlines (Space Grotesk):** A structured, geometric font. Use `display-lg` (3.5rem) for hero statements. It should feel architectural and uncompromising.
*   **Body (Inter):** Highly legible and neutral. Use for all technical specs and long-form copy.
*   **Labels (Inter - Monospaced Style):** Use `label-sm` for technical data points (e.g., "TOLERANCE: +/- 0.001mm"). This conveys "Micron-level" accuracy.

**Typographic Hierarchy Note:** Use extreme scale contrast. A `display-lg` headline should often sit adjacent to a `label-sm` technical annotation to create an editorial, high-design feel.

### Elevation & Depth
In this system, depth is earned, not given. We replace traditional shadows with **Tonal Layering**.

*   **The Layering Principle:** Place a `surface_container_lowest` card on a `surface_container_low` section. This creates a "recessed" or "milled" effect, suggesting the UI has been carved out of the slate background.
*   **Ambient Shadows:** If an element must float (e.g., a modal), use an ultra-diffused shadow.
    *   *Shadow:* `0px 24px 48px rgba(0, 0, 0, 0.4)`
    *   The shadow color should never be pure black; it should be a tinted version of `surface_container_lowest`.
*   **The "Ghost Border" Fallback:** For accessibility in high-density data grids, use a "Ghost Border." Use `outline_variant` at **15% opacity**. It should be felt, not seen.
*   **Roundedness:** **0px.** There are no rounded corners in this design system. Precision is found in the right angle.

### Do’s and Don’ts

**Do:**
*   **Align to the Grid:** Every element must snap to a strict 8px/4px grid. 
*   **Use High-Contrast Scales:** Combine very large headings with very small, precise labels.
*   **Embrace Negative Space:** Let the "Deep Slate" breathe. It suggests premium quality and high-end positioning.
*   **Use Photography:** Use macro shots of machined metal, circuit paths, and architectural structures.

**Don’t:**
*   **No Rounded Corners:** Ever. The "Roundedness Scale" is strictly 0px.
*   **No Generic Shadows:** Avoid "Card Shadows" that make the UI look like a basic SaaS product.
*   **No Centered Layouts:** Prefer left-aligned, asymmetrical compositions that feel like a technical schematic.
*   **No Vibrant Gradients:** Keep gradients subtle and metallic. This is engineering, not gaming.
