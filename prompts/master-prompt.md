WELBER SUED — MASTER IMPLEMENTATION SPECIFICATION

You are building the website for WELBER SUED, a professional music producer.

The provided Figma design is the PRIMARY VISUAL SOURCE OF TRUTH.

The objective is not to reinterpret the design or create a similar website.

The objective is to reproduce the provided design as faithfully as possible while implementing the interactive behavior described in this specification.

This is an experimental, motion-driven music producer portfolio.

The final website should feel like a premium interactive digital experience rather than a conventional portfolio template.

==================================================
SOURCE OF TRUTH
==================================================

Use these sources in this order:

1. Figma design
2. Supplied visual assets
3. Supplied interaction/code references
4. This specification

Never replace a visual decision from the Figma with a generic web-design convention.

If something in the Figma looks unusual, asymmetric, sparse, oversized, experimental, or unconventional, preserve it.

Do not redesign the composition.

Do not add sections that are not present.

The footer is NOT part of the current implementation.

==================================================
ASSETS
==================================================

I will provide several assets separately.

Some elements in the Figma could technically be recreated using CSS, SVG, Canvas, or other code.

DO NOT recreate an element if I provide its canonical asset.

Use the supplied asset instead.

This applies particularly to:

- logos
- wordmarks
- music clefs
- dotted background patterns
- custom icons
- decorative SVGs
- illustrations
- images
- 3D models

Never replace supplied SVGs with:
- Lucide icons
- Font Awesome
- Heroicons
- Unicode symbols
- CSS approximations

The supplied asset is the visual source of truth.

Code should be used primarily to control behavior, animation, positioning, transformation, interaction and responsiveness.

==================================================
TECHNOLOGY
==================================================

Use:

- React
- TypeScript
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- GSAP ScrollSmoother where appropriate
- Three.js
- React Three Fiber where appropriate
- Web Audio API
- HTML Canvas where appropriate

GSAP should be the primary animation orchestration system.

Do not attempt to reproduce the main motion system exclusively with CSS transitions.

==================================================
MOTION PHILOSOPHY
==================================================

Motion is part of the visual identity.

Do not use generic fade-in animations as the default.

Avoid:

opacity: 0 → 1

for entire sections unless explicitly requested.

Use combinations of:

- position
- scale
- rotation
- 3D transforms
- perspective
- clip-path
- stagger
- spring-like movement
- velocity
- scroll position
- scroll velocity
- depth
- opacity as a supporting property

Motion should feel physical and intentional.

Different elements should have different timing.

Do not make every element animate simultaneously.

Do not use the same easing and duration everywhere.

==================================================
VISUAL LANGUAGE
==================================================

The visual language should be:

- dark
- experimental
- musical
- editorial
- premium
- technical
- slightly retro-digital
- minimal
- tactile
- motion-driven

Avoid generic:
- SaaS aesthetics
- agency landing pages
- excessive gradients
- excessive glow
- excessive shadows
- generic glassmorphism
- generic cards
- generic hover effects

Negative space is intentional.

Small visual details are important.

==================================================
SCROLL
==================================================

Smooth scrolling is a fundamental part of the experience.

Use GSAP ScrollSmoother where technically appropriate.

Use ScrollTrigger for scroll-driven interactions.

Scroll should feel fluid and premium.

Do not create uncomfortable scroll-jacking.

Scroll-driven animations should be synchronized with the actual scroll position.

==================================================
RESPONSIVENESS
==================================================

Do not simply shrink the desktop design.

The desktop composition is the primary visual reference.

On smaller screens, preserve:

- hierarchy
- visual identity
- motion language
- typography relationships
- interaction logic

Adapt the composition intelligently.

Do not turn the mobile version into a generic stacked layout.

==================================================
PERFORMANCE
==================================================

Animation must not depend on constant React state updates.

Use:

- refs
- GSAP
- requestAnimationFrame
- Canvas
- Three.js

appropriately.

Clean up:

- GSAP contexts
- event listeners
- animation frames
- audio resources
- Three.js resources

when components unmount.

Cap devicePixelRatio where appropriate.

Lazy-load heavy assets.

==================================================
ACCESSIBILITY
==================================================

Interactive controls must remain keyboard accessible.

Provide appropriate accessible labels.

Decorative assets should not unnecessarily enter the accessibility tree.

Respect prefers-reduced-motion.

Reduced motion should reduce motion intensity without destroying content or hierarchy.

==================================================
CRITICAL RULE
==================================================

DO NOT SIMPLIFY THE DESIGN.

If something requires a technically sophisticated implementation to reproduce the intended behavior, implement the sophisticated behavior.

The goal is not "similar".

The goal is "faithful".