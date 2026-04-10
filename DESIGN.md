# Design System Specification: The Serene Layering

## 1. Overview & Creative North Star
This design system is anchored by a Creative North Star we call **"The Supportive Horizon."** Unlike traditional productivity tools that feel like rigid spreadsheets, this system treats the interface as a living, breathing environment. It prioritizes the user’s mental state by replacing digital clutter with organic depth, intentional asymmetry, and a sense of "Apple-level" physical presence.

We break the "template" look by avoiding the standard 12-column grid in favor of an editorial layout. Elements are not merely placed; they are "floated" or "nested," using overlapping glass surfaces and soft aurora transitions to create a UI that feels less like a tool and more like a sanctuary.

---

## 2. Colors & Atmospheric Depth
The color palette is built on a foundation of calming indigos, mints, and peaches, governed by Material Design logic but applied with a high-end editorial lens.

### The "No-Line" Rule
To achieve a premium, seamless feel, **designers are prohibited from using 1px solid borders for sectioning.** Boundaries must be defined through:
1.  **Tonal Shifts:** Placing a `surface-container-low` card against a `surface` background.
2.  **Shadow Depth:** Using ambient light to define edges.
3.  **Negative Space:** Using the spacing scale to create invisible "gutters."

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, semi-translucent sheets. 
- **Level 0 (Base):** `surface` (#f9f9fc). The canvas.
- **Level 1 (Sections):** `surface-container-low` (#f2f3f7) or `surface-container` (#eceef3).
- **Level 2 (Interactive Elements):** `surface-container-lowest` (#ffffff).
- **Level 3 (Floating Overlays):** Glassmorphism using `surface` tokens at 60-80% opacity with a `24px` to `40px` backdrop blur.

### The Glass & Gradient Rule
Standard CTAs should not be flat. Use a subtle linear gradient (Top-Left to Bottom-Right) transitioning from `primary` (#4c55b6) to `primary_container` (#8c95fb). This provides a visual "soul" and mimics the way light hits a premium physical surface.

---

## 3. Typography: The Editorial Voice
This system utilizes two high-end sans-serifs to balance authority with approachability.

*   **Display & Headlines (Manrope):** Use large, tight-leading headlines to create a signature look. The high x-height of Manrope provides a modern, confident tone. Use `display-lg` (3.5rem) sparingly for "Moment of Zen" screens.
*   **Navigation & Functional Labels (Plus Jakarta Sans):** Used for `label-md` and `label-sm`. The wider aperture of Jakarta ensures legibility at small sizes, making the tool feel professional and engineered.

**Hierarchy Tip:** Always pair a `headline-lg` with a `body-md` in `on_surface_variant` (#5b5f65). The contrast in color—not just size—creates an expensive, editorial feel.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering**, mimicking how light passes through frosted glass and soft fabric.

*   **The Layering Principle:** Instead of shadows, stack surfaces. A `surface-container-highest` element sitting on a `surface-container-low` background creates a natural, soft-touch contrast.
*   **Ambient Shadows:** For "floating" glass cards, use extra-diffused shadows. 
    *   *Value:* `0px 20px 40px`.
    *   *Color:* Tint the shadow with `primary` at 4-6% opacity rather than using black. This mimics natural light reflecting the UI's brand colors.
*   **The "Ghost Border" Fallback:** If accessibility requires a border, use the `outline-variant` (#aeb2b8) at **15% opacity**. It should be felt, not seen.
*   **Backdrop Blur:** All floating modals and navigation bars must use a `backdrop-filter: blur(32px)`.

---

## 5. Components

### Glass Cards
The signature component of this system.
- **Background:** `surface` at 70% opacity.
- **Corners:** `xl` (3rem / 48px) to emphasize softness and safety.
- **Interaction:** On hover, the card should lift slightly (shadow opacity increases from 4% to 8%) and the backdrop-blur should increase.

### Buttons
- **Primary:** Gradient from `primary` to `primary_dim`. Rounded `full` (9999px). No border.
- **Secondary:** `surface-container-highest`. Rounded `full`. Text in `on_surface`.
- **Tertiary/Ghost:** Text-only in `primary`, but with a `surface-container-low` background appearing only on hover.

### Inputs & Fields
- **Container:** Use `surface-container-low` with a `3xl` (3rem) corner radius.
- **Focus State:** Transition the background to `surface-container-lowest` and add a "Ghost Border" using `primary` at 20% opacity. Forbid the use of heavy 2px active borders.

### Selection & Progress (Custom)
- **Aurora Progress Bars:** Instead of a solid color, progress bars should use a three-color gradient: `primary` (#4c55b6) to `secondary` (#29695d) to `tertiary_fixed` (#fdcdb1). This symbolizes the "flow" of a productive day.
- **Chips:** Use `secondary_container` (#afefdf) for positive states and `tertiary_container` (#fdcdb1) for "gentle reminders."

---

## 6. Do’s and Don’ts

### Do:
*   **DO** use whitespace as a functional tool. If you think a section needs a divider line, double the padding instead.
*   **DO** use "3xl" (3rem) corners for large layout containers and "DEFAULT" (1rem) for internal UI elements like buttons or chips to create a "nested" aesthetic.
*   **DO** utilize the `on_surface_variant` (#5b5f65) for secondary text to maintain a low-stress visual hierarchy.

### Don’t:
*   **DON'T** use pure black (#000000) or pure white (#FFFFFF) for text. Always use the `on_surface` (#2e3338) and `surface` tokens to keep the contrast "reassuring" rather than "jarring."
*   **DON'T** use sharp 90-degree corners anywhere. Even small icons should have a subtle rounding.
*   **DON'T** overwhelm the user with animations. Micro-interactions should be "slow-in, slow-out" with durations between 300ms–500ms to maintain a calm atmosphere.