---

name: high-performance-web-animation
description: Designs, implements, audits, and optimizes high-performance web animations and interactive experiences, especially GSAP, ScrollTrigger, Lenis, Canvas, WebGL, and WebGPU. Use when building or modifying animated websites, scroll-driven experiences, smooth scrolling, immersive landing pages, Awwwards/FWA-style interactions, particle systems, visual effects, or when diagnosing animation jank, dropped frames, layout thrashing, excessive CPU/GPU usage, or poor rendering performance.
--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# High-Performance Web Animation

## Purpose

Build visually rich web experiences while maintaining stable rendering performance across realistic devices.

The primary objective is not to maximize animation complexity. It is to minimize unnecessary main-thread work, layout invalidation, painting, rasterization, JavaScript execution, memory pressure, and GPU workload.

Treat rendering performance as a budget.

At 60 Hz, a frame arrives approximately every 16.6 ms.

At 120 Hz, a frame arrives approximately every 8.3 ms.

These are total frame budgets, not animation-only budgets. JavaScript, style calculation, layout, paint, compositing, input handling, browser work, and other tasks compete for the same time.

Do not assume that a library being highly optimized automatically produces a high-performance implementation. Architecture and rendering behavior matter more than the presence of an animation library.

---

# Core Principles

## 1. Understand the rendering cost before optimizing

Do not optimize based only on property names or assumptions.

When performance matters, determine which browser work the implementation actually causes:

* JavaScript execution
* Style recalculation
* Layout
* Paint
* Rasterization
* Compositing
* GPU memory usage
* Event processing
* DOM mutations

Prefer compositor-friendly techniques, but verify expensive cases with browser profiling tools when practical.

Performance decisions should be based on measured behavior whenever a real performance problem exists.

---

## 2. Prefer transform and opacity for frequent animation

For ordinary DOM animation, prefer properties that can usually be handled without repeatedly changing document geometry:

```js
gsap.to(element, {
  x: 100,
  y: 50,
  scale: 1.1,
  rotation: 10,
  opacity: 0.5
});
```

Prefer GSAP transform shortcuts:

```js
x
y
xPercent
yPercent
scale
scaleX
scaleY
rotation
rotationX
rotationY
skewX
skewY
```

over manually constructing transform strings when using GSAP.

Example:

```js
// Prefer
gsap.to(element, {
  x: 100
});

// Instead of unnecessarily constructing a transform string
gsap.to(element, {
  transform: "translateX(100px)"
});
```

This does not mean transform and opacity are universally free. Large layers, filters, blending, rasterization, memory usage, and compositing can still become expensive.

---

# 3. Avoid animating layout geometry when transform can express the effect

Avoid continuously animating:

```text
top
left
width
height
margin
padding
```

when the desired visual result can be achieved with transforms.

Prefer:

```js
gsap.to(element, {
  x: 100
});
```

instead of:

```js
gsap.to(element, {
  left: 100
});
```

For an element that visually needs to move without changing document flow, use transforms.

If changing layout geometry is genuinely required, accept the cost rather than forcing a transform-based workaround that changes semantics or behavior.

---

# 4. Treat paint-heavy effects as expensive

Be cautious when animating:

```text
box-shadow
filter
backdrop-filter
blur
drop-shadow
large gradients
complex clipping
large masks
```

These can cause substantial paint or rasterization work depending on the browser, element size, effect complexity, and device.

Do not automatically classify an effect as safe or unsafe based only on its CSS property.

When a visual effect is expensive:

1. Reduce the affected area.
2. Reduce effect complexity.
3. Avoid animating it every frame when possible.
4. Consider pre-rendering or baking static effects.
5. Move suitable effects into Canvas/WebGL when DOM rendering becomes the bottleneck.
6. Profile before and after the change.

---

# GSAP Rules

## 5. Prefer GSAP transform properties

Use GSAP's numeric transform properties whenever possible.

```js
gsap.to(".card", {
  x: 200,
  y: -50,
  scale: 1.1,
  rotation: 5,
  duration: 1
});
```

Avoid unnecessarily manipulating raw CSS transform strings inside animation loops.

---

## 6. Use timelines for coordinated animation

When multiple animations belong to one interaction or sequence, prefer a timeline:

```js
const tl = gsap.timeline();

tl.to(".hero-title", {
  y: 0,
  opacity: 1,
  duration: 0.8
})
.to(".hero-image", {
  scale: 1,
  opacity: 1,
  duration: 1
}, "<0.2");
```

Timelines provide centralized lifecycle and sequencing.

Do not create a timeline merely for the sake of using one. Independent animations are acceptable when they genuinely have independent lifecycles.

---

## 7. Do not combine competing animation systems

Do not use CSS transitions and GSAP to control the same property on the same element simultaneously.

Avoid:

```css
.element {
  transition: all 0.3s ease;
}
```

combined with GSAP animation of those same properties.

Instead, choose one system for the property.

Prefer explicit transitions over `transition: all`:

```css
.element {
  transition: opacity 200ms ease;
}
```

when CSS transitions are appropriate.

---

## 8. Use autoAlpha intentionally

When an element should become both visually invisible and non-interactive, `autoAlpha` can be useful:

```js
gsap.to(element, {
  autoAlpha: 0
});
```

`autoAlpha` combines opacity with visibility.

Use it when the element should effectively disappear from visual interaction.

Do not use `autoAlpha` indiscriminately when the element must remain visible to accessibility technology or when `visibility` semantics are inappropriate.

---

# will-change

## 9. Treat will-change as an optimization hint, not a default

Do not add:

```css
* {
  will-change: transform;
}
```

Do not apply `will-change` globally to animated elements.

Excessive layer promotion can increase memory consumption and may make performance worse.

Use it selectively when there is evidence that it helps.

For example:

```css
.hero-media {
  will-change: transform;
}
```

should only be introduced when appropriate for the actual animation and target browsers.

Do not claim that `will-change` guarantees GPU acceleration.

For long-lived or conditional animations, consider adding and removing the hint around the period where it is useful rather than keeping it permanently.

---

# Scroll Performance

## 10. Avoid expensive work directly inside scroll events

Do not implement heavy animation logic like:

```js
window.addEventListener("scroll", () => {
  // expensive DOM reads
  // expensive DOM writes
  // layout calculations
  // dozens of animations
});
```

For scroll-driven animation, prefer GSAP ScrollTrigger or another architecture that coordinates updates efficiently.

If using Lenis with GSAP, synchronize the systems correctly rather than creating competing animation loops.

Typical integration:

```js
const lenis = new Lenis();

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);
```

Use the exact integration appropriate for the installed Lenis and GSAP versions. Inspect the project's existing dependencies and documentation rather than assuming API compatibility.

---

# ScrollTrigger

## 11. Avoid running unnecessary animation outside the viewport

For scroll-driven animations:

* Start work near the relevant viewport region.
* Avoid continuously updating invisible content.
* Kill or disable unnecessary animations when they are no longer needed.
* Use `ScrollTrigger` lifecycle controls appropriately.
* Consider batching similar elements.
* Avoid creating hundreds of independent triggers when a smaller number can represent the same behavior.

Example:

```js
ScrollTrigger.batch(".card", {
  onEnter: (elements) => {
    gsap.to(elements, {
      y: 0,
      opacity: 1,
      stagger: 0.08
    });
  }
});
```

Do not use `ScrollTrigger.batch()` automatically. Use it when multiple similar elements share an interaction pattern.

---

## 12. Use fastScrollEnd when the interaction benefits from it

For animations where intermediate scroll states are not valuable during very fast scrolling, consider:

```js
ScrollTrigger.create({
  trigger: section,
  fastScrollEnd: true
});
```

Use this as an interaction optimization, not as a universal performance switch.

Verify that the resulting interaction still behaves correctly.

---

# Smooth Scrolling

## 13. Maintain a single coherent animation clock

Smooth scrolling libraries such as Lenis often use `requestAnimationFrame`.

When integrating one with GSAP:

* Avoid multiple competing RAF loops.
* Synchronize scroll updates with the GSAP ticker where appropriate.
* Avoid recalculating expensive layout information every tick.
* Do not recreate ScrollTriggers during normal scrolling.
* Keep scroll callbacks lightweight.

The objective is one predictable animation/update pipeline rather than several independent loops fighting for main-thread time.

---

# Layout Thrashing

## 14. Separate DOM reads from DOM writes

Avoid alternating layout reads and writes in a loop.

Bad:

```js
elements.forEach((el) => {
  const width = el.getBoundingClientRect().width;
  el.style.width = `${width + 10}px`;
});
```

This pattern can force repeated layout calculations when subsequent reads depend on earlier writes.

Prefer batching reads:

```js
const widths = elements.map((el) => {
  return el.getBoundingClientRect().width;
});
```

Then perform writes:

```js
elements.forEach((el, index) => {
  gsap.set(el, {
    x: widths[index] + 10
  });
});
```

General rule:

```text
READ
READ
READ
READ

then

WRITE
WRITE
WRITE
WRITE
```

Avoid:

```text
READ
WRITE
READ
WRITE
READ
WRITE
```

inside performance-sensitive loops.

---

# DOM Geometry

## 15. Cache values that do not need to be recalculated every frame

Avoid repeatedly calling:

```js
getBoundingClientRect()
offsetWidth
offsetHeight
scrollWidth
scrollHeight
getComputedStyle()
```

inside animation loops unless the calculation is genuinely required.

Calculate static or slowly changing geometry during:

* initialization
* resize
* layout changes
* relevant lifecycle events

rather than every animation frame.

When responsive behavior requires recalculation, use an appropriate resize strategy and avoid excessive synchronous work.

---

# Pointer Events

## 16. Disable interaction on decorative layers

For purely visual overlays that should never receive pointer interaction:

```css
.decorative-layer {
  pointer-events: none;
}
```

Use this for:

* decorative particles
* background effects
* visual overlays
* purely ornamental canvas layers

Do not use it on elements that are supposed to receive interaction.

---

# content-visibility

## 17. Defer rendering of distant content when appropriate

For large documents with sections far below the initial viewport, consider:

```css
.section {
  content-visibility: auto;
  contain-intrinsic-size: 1000px;
}
```

Use this selectively.

Before applying it, verify that:

* the section can safely be skipped until near the viewport;
* layout behavior remains correct;
* intrinsic sizing is appropriate;
* important accessibility or measurement behavior is not disrupted.

Do not blindly apply `content-visibility: auto` to the entire application.

---

# DOM vs Canvas vs WebGL/WebGPU

## 18. Choose the rendering technology based on scene characteristics

Do not use a fixed element-count threshold as a universal rule.

Performance depends on:

* element complexity
* device capability
* DOM hierarchy
* paint area
* text rendering
* filters
* SVG complexity
* JavaScript workload
* interaction frequency
* GPU capabilities
* memory pressure
* number of simultaneously changing objects

Use these architectural heuristics:

### DOM + CSS + GSAP

Prefer for:

* semantic content
* typography
* navigation
* buttons
* forms
* editorial layouts
* accessible interactive elements
* relatively small numbers of animated objects

### SVG

Prefer for:

* logos
* icons
* diagrams
* vector illustrations
* moderate numbers of vector elements

Be cautious with highly complex SVG scenes that require frequent path or filter updates.

### Canvas 2D

Prefer for:

* particles
* procedural 2D effects
* large numbers of simple visual objects
* effects that do not need individual DOM semantics

Remember that Canvas 2D still has CPU-side costs depending on the workload.

### WebGL / WebGPU

Consider for:

* thousands of visual objects
* particle systems
* image distortion
* shader effects
* fluid/liquid effects
* dense morphing
* custom lighting
* GPU-oriented visual simulations

Use DOM for semantic/editorial content and Canvas/WebGL/WebGPU as a visual layer when the effect exceeds what DOM rendering can efficiently provide.

Do not move an effect to WebGL merely because WebGL is "faster." Initialization, shader complexity, texture memory, synchronization, and implementation complexity also have costs.

---

# Canvas and WebGL Architecture

## 19. Prefer a persistent rendering surface

For immersive background effects, prefer a stable canvas:

```html
<canvas class="webgl-background"></canvas>
```

rather than repeatedly creating and destroying rendering contexts.

Keep semantic content in the DOM.

Use the canvas as a visual layer behind or above the content when appropriate.

Example architecture:

```text
DOM
├── Navigation
├── Typography
├── Content
├── Interactive controls
└── Accessible UI

Canvas/WebGL
└── Decorative visual simulation
```

Do not move semantic content into Canvas merely for visual performance.

---

# Textures and Assets

## 20. Optimize image and texture payloads

For normal web images:

* Prefer AVIF or WebP when appropriate.
* Use responsive image dimensions.
* Do not ship a 4K image to a small mobile display.
* Lazy-load below-the-fold assets when appropriate.
* Preload only genuinely critical assets.

For WebGL textures:

* Consider GPU-compressed formats such as KTX2/Basis Universal where supported by the renderer and pipeline.
* Match texture dimensions to actual display requirements.
* Avoid unnecessary high-resolution textures.
* Dispose of textures that are no longer required.

Memory usage is part of rendering performance.

---

# Animation Lifecycle

## 21. Every animation must have a lifecycle

In React, Vue, Nuxt, Svelte, and other reactive environments, do not leave animations, event listeners, timers, ScrollTriggers, or tickers alive after a component is destroyed.

For GSAP contexts:

```js
const ctx = gsap.context(() => {
  // animations
});

return () => {
  ctx.revert();
};
```

Adapt the cleanup mechanism to the framework.

The exact lifecycle API depends on the framework and project architecture.

---

## 22. Clean up all external resources

When a component is destroyed, consider:

```text
GSAP animations
ScrollTrigger instances
event listeners
ResizeObserver
IntersectionObserver
requestAnimationFrame loops
timers
Lenis instances
WebGL render loops
WebGL textures
WebGL geometries
WebGL materials
WebGL renderer
```

Do not assume garbage collection alone will correctly release external resources.

---

# Accessibility and Reduced Motion

## 23. Respect prefers-reduced-motion

Check:

```js
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
```

For reduced-motion users, prefer:

* shorter transitions
* opacity changes
* minimal movement
* removal of parallax
* removal of large-scale transformations
* simplified effects

Do not simply accelerate every animation to an extreme timescale unless that behavior has been intentionally designed and tested.

Prefer explicit reduced-motion behavior:

```js
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {
  gsap.set(elements, {
    clearProps: "transform"
  });

  // Use simplified or static states.
} else {
  // Full animation.
}
```

Reduced motion is an accessibility requirement, not merely a performance optimization.

---

# Responsive Performance

## 24. Adapt visual complexity to the device

Do not assume desktop animation settings are appropriate for mobile.

Consider reducing:

* particle count
* texture resolution
* blur radius
* shadow complexity
* animation frequency
* number of simultaneous effects
* WebGL resolution
* DPR scaling

Example:

```js
const isMobile = window.matchMedia("(max-width: 768px)").matches;

const particleCount = isMobile ? 300 : 1200;
```

Prefer capability-based decisions where possible rather than relying exclusively on screen width.

Do not use user-agent detection unless there is a specific reason.

---

# Performance Budget

## 25. Treat performance as a budget

For animation-heavy pages, evaluate:

```text
Frame time
Long tasks
JavaScript execution
Layout
Paint
Rasterization
Compositing
GPU memory
Network payload
Image/texture memory
DOM size
Animation count
```

Do not promise a fixed FPS.

A "120 FPS" target cannot be guaranteed across all browsers, displays, thermals, power states, and devices.

Instead, design for:

* stable frame pacing
* minimal dropped frames
* low main-thread contention
* predictable resource usage
* graceful degradation

---

# Profiling Workflow

## 26. Profile before making invasive optimizations

When investigating jank:

1. Reproduce the problem.
2. Identify the affected interaction.
3. Record a performance trace.
4. Inspect long tasks.
5. Inspect JavaScript execution.
6. Inspect style/layout activity.
7. Inspect paint/rasterization.
8. Inspect layer/compositing behavior.
9. Inspect memory if relevant.
10. Identify the dominant bottleneck.
11. Change one architectural factor.
12. Measure again.

Do not make a large number of unrelated optimizations simultaneously.

The objective is to identify the actual bottleneck.

---

# Common Anti-Patterns

Avoid:

```text
transition: all
```

when unnecessary.

Avoid:

```text
will-change: transform
```

globally.

Avoid:

```text
window.addEventListener("scroll", expensiveFunction)
```

for animation-heavy work.

Avoid repeated:

```js
getBoundingClientRect()
```

inside high-frequency loops.

Avoid continuously animating layout properties when transforms can represent the effect.

Avoid creating hundreds of independent animation loops.

Avoid leaving ScrollTriggers alive after component unmount.

Avoid recreating WebGL resources on every render.

Avoid shipping unnecessarily large textures.

Avoid rendering complex visual effects when they are outside the viewport.

Avoid using WebGL for content that needs normal DOM semantics and accessibility.

Avoid optimizing based solely on theoretical GPU behavior without profiling.

---

# Decision Process

When asked to implement an animation, follow this sequence:

```text
1. What is being animated?
        ↓
2. Is it semantic content or decoration?
        ↓
3. Can DOM + CSS represent it efficiently?
        ↓
4. Can transform/opacity represent the movement?
        ↓
5. Is the effect paint-heavy?
        ↓
6. Is it repeated at large scale?
        ↓
7. Would Canvas/WebGL/WebGPU materially improve the workload?
        ↓
8. How will it behave outside the viewport?
        ↓
9. How will it behave on mobile?
        ↓
10. How will reduced motion work?
        ↓
11. How will the animation be cleaned up?
        ↓
12. How will performance be measured?
```

Do not jump directly to WebGL because the visual design is complex.

Do not use DOM simply because it is familiar when the scene contains thousands of independent visual objects.

Choose the simplest rendering architecture that can satisfy the visual requirement within the performance budget.

---

# Implementation Checklist

Before completing an animation-heavy feature, verify:

### Rendering

* [ ] Frequent movement uses transforms where appropriate.
* [ ] Opacity is used where appropriate.
* [ ] Layout properties are not unnecessarily animated.
* [ ] Expensive filters and shadows are justified.
* [ ] Large paint areas have been considered.

### GSAP

* [ ] GSAP transform shortcuts are used where appropriate.
* [ ] Related animations are grouped into timelines when useful.
* [ ] CSS transitions do not conflict with GSAP-controlled properties.
* [ ] `will-change` is not applied indiscriminately.
* [ ] Animation instances have a cleanup path.

### Scroll

* [ ] Expensive work is not performed directly on every native scroll event.
* [ ] ScrollTrigger instances are scoped and cleaned up.
* [ ] Offscreen animation work is minimized.
* [ ] Smooth scrolling uses a coherent animation/update loop.
* [ ] Fast scrolling behavior has been considered.

### DOM

* [ ] Layout reads and writes are batched.
* [ ] Geometry is cached when possible.
* [ ] Decorative layers use `pointer-events: none` when appropriate.
* [ ] `content-visibility` is used only where appropriate.

### Rendering technology

* [ ] DOM is used for semantic content.
* [ ] SVG complexity is appropriate.
* [ ] Canvas is considered for large 2D visual scenes.
* [ ] WebGL/WebGPU is considered for GPU-oriented effects.
* [ ] Rendering technology is not unnecessarily complex.

### Assets

* [ ] Images use appropriate formats and dimensions.
* [ ] WebGL textures are appropriately sized.
* [ ] GPU-compressed textures are considered when relevant.
* [ ] Unused rendering resources are disposed.

### Accessibility

* [ ] `prefers-reduced-motion` is respected.
* [ ] Semantic content remains accessible.
* [ ] Decorative layers do not interfere with interaction.
* [ ] Animation is not required to understand or operate the interface.

### Validation

* [ ] The feature was tested on the intended viewport sizes.
* [ ] Performance was profiled when performance was a requirement.
* [ ] The final implementation does not introduce unnecessary animation loops.
* [ ] Cleanup was verified.
* [ ] Relevant tests, linting, and type checks were executed.

---

# References

For detailed guidance, keep large bodies of knowledge outside this file:

* `references/rendering-pipeline.md`
* `references/gsap-patterns.md`
* `references/scroll-performance.md`
* `references/webgl-architecture.md`
* `references/performance-profiling.md`
* `references/accessibility.md`

Read only the reference material relevant to the current task.

# Completion Criteria

An animation implementation is complete when:

1. The requested visual behavior works correctly.
2. The implementation follows the repository's existing architecture.
3. Rendering work is proportional to the visual requirement.
4. No unnecessary layout thrashing or animation loops remain.
5. Offscreen and lifecycle behavior has been considered.
6. Reduced-motion behavior exists where appropriate.
7. Resources are cleaned up correctly.
8. Relevant validation has actually been executed.
9. Performance claims are based on measurement rather than assumptions.
10. No unrelated refactoring has been introduced.
