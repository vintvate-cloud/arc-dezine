# List of Changes & Requirements for Luxury Sensory Architecture Website

Based on the provided JSON specifications, here is the detailed list of changes and requirements to implement for the project:

## 1. Project Core & Strategy
*   **Goal:** Recreate a cinematic, high-end architectural experience. Focus strongly on storytelling, motion, and sensory-driven visuals.
*   **Priority:** Emphasize visual experience and aesthetics over dense content.
*   **Design Language:** Minimal, luxury, editorial, sensory, and texture-focused.
*   **Strict Constraints:** No cluttered UI, no fast/aggressive animations, no cheap transitions, and no generic layouts. The scroll must be smooth, and imagery must be high-quality.

## 2. Technical Stack & Scroll System
*   **Scroll Engine:** Implement smooth inertia scrolling using **Lenis** combined with **GSAP**.
*   **Scroll Feeling:** Soft, floating, cinematic without any scroll jumps. High FPS is critical.
*   **Performance:** Enable lazy loading, optimize media, and avoid heavy blocking scripts.

## 3. Section Changes & Implementation Details

### Section 1: Hero - Branding Introduction
*   **Layout:** Fullscreen.
*   **Background:** Client-provided video (autoplay, loop, muted, 0.8x speed) showing slow wind/fabric/light motion. Add a 20% opacity dark overlay.
*   **Typography:** Enhance branding with strong typography and cinematic composition.
*   **Text Animation:** Implement auto-transitioning text that is **time-based** (NOT scroll-based).
    *   *Sequence:* Fade-in -> Hold -> Fade-out -> Next.
    *   *Timing:* 1200ms transition, 2000ms delay, `easeInOut` easing.
    *   *Content:* "Crafting spaces that breathe", "Where texture meets emotion", "Designed for quiet luxury", "Architecture that feels alive".

### Section 2: Immersion Transformation (Scroll-Driven Story)
*   **Behavior:** Pin the section for 2 to 3 viewports. Use scrubbed GSAP animations.
*   **Animation Details (Layered Fade Depth Effect):**
    1.  Empty grid/wireframe appears (fade in, slight scale).
    2.  Structure and layout build (slide and fade).
    3.  Materials and textures added (layered fade stacking with multiple layers fading at different speeds for depth).
    4.  Final polished design revealed (full clarity and lighting enhancement).

### Section 3: Metrics
*   **Content:** Projects completed, Years experience, Clients served.
*   **Animation:** Smooth counter animation (1500ms duration).
*   **Design:** Large, elegant typography in a centered or grid layout.

### Section 4: About Us
*   **Layout:** Split screen (Image on left, Text on right).
*   **Animation:** Fade in with slight parallax.
*   **Tone:** Clean, editorial, and calm.

### Section 5: How We Work (Process)
*   **Layout:** Horizontal scroll or vertical stack.
*   **Structure:** Icon, title, and short description for each step.
*   **Animation:** Fade with slight motion.

### Section 6: Our Projects
*   **Layout:** Grid or masonry.
*   **Hover Effect:** "Texture Zoom" (scale to 1.1 over 400ms with `easeOut`), zooming into material details like wood grain or marble veins.
*   **Transition:** Smooth fade between items.

### Section 7: Client Reviews
*   **Layout:** Auto-slider or scroll-cards.
*   **Animation:** Soft fade and subtle motion.

### Removed Sections
*   **Section 8 (Explore Gallery):** REMOVE COMPLETELY (Not required by client).

## 4. Sensory Design & Image Effects
*   **Lighting System:** Use a slightly different lighting mood per section (e.g., warm morning light, ambient evening light, natural daylight, soft indoor lighting).
*   **Material Emotions:**
    *   *Wood:* Warm quiet mornings, soft warm light, focus on grain.
    *   *Marble:* Luxury and stillness, cool lighting, sharp texture detail.
    *   *Wine:* Evening ambience, dark background, warm highlights.
    *   *Coffee:* Cozy warmth, brown tones, soft blur.
    *   *Kitchen Garden:* Fresh morning life, green tones, natural light.
*   **Images:** High resolution only. Apply micro-animations on load. Ensure parallax effects are very subtle. Avoid static feelings.

## 5. Final Deliverables
*   Pixel-perfect UI.
*   Smooth GSAP animations.
*   Fully responsive layout.
*   Production-ready code.
