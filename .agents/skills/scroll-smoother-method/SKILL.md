# SKILL.md

## Skill: Safely Integrating GSAP ScrollSmoother Into Existing Vue + Tailwind Projects

### Purpose

This skill should be used whenever a Vue application already contains GSAP ScrollTrigger animations and a new requirement appears to add ScrollSmoother.

The goal is to prevent common failures such as:

* Broken pin sections
* Elements jumping during scroll
* Incorrect scroll distances
* Overlapping pinned sections
* Scroll jitter
* Refresh loops
* Layout shifts
* Hydration issues
* Mobile scrolling inconsistencies

This skill assumes:

* Vue 3
* Composition API
* TailwindCSS
* GSAP
* ScrollTrigger
* ScrollSmoother

---

# Core Rule

Never add ScrollSmoother directly into an existing project without first auditing every ScrollTrigger.

Projects with multiple `pin: true` sections require migration planning.

Most ScrollSmoother bugs are not caused by ScrollSmoother itself.

They are caused by:

* Incorrect DOM structure
* Hardcoded dimensions
* Improper pinning strategy
* Missing refreshes
* Transform conflicts
* Incorrect initialization timing

---

# Step 1: Audit Existing ScrollTriggers

Before touching any code, locate every ScrollTrigger.

Search for:

```javascript
ScrollTrigger.create(
```

and

```javascript
scrollTrigger: {
```

Create an inventory.

Example:

```text
Hero Pin
pin: true

Features Section
pin: true

Horizontal Gallery
pin: true

Testimonials
scrub only

Footer Reveal
scrub only
```

Classify each trigger:

### Category A

Simple scrub animation

```javascript
scrub: true
```

Usually safe.

### Category B

Pinned section

```javascript
pin: true
```

Requires inspection.

### Category C

Horizontal scrolling

```javascript
pin: true
scrub: true
xPercent
```

High risk.

### Category D

Nested triggers

Trigger inside another pinned area.

Highest risk.

---

# Step 2: Verify ScrollSmoother-Compatible DOM

ScrollSmoother requires:

```html
<body>
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <!-- Entire Application -->
    </div>
  </div>
</body>
```

Vue example:

```vue
<template>
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <router-view />
    </div>
  </div>
</template>
```

Never place:

```html
position: fixed
```

elements inside smooth-content unless absolutely necessary.

Move them outside when possible.

Bad:

```html
<div id="smooth-content">
  <Navbar />
</div>
```

Better:

```html
<Navbar />

<div id="smooth-wrapper">
  <div id="smooth-content">
    <router-view />
  </div>
</div>
```

---

# Step 3: Register Plugins Correctly

Create a dedicated GSAP plugin setup.

```javascript
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(
  ScrollTrigger,
  ScrollSmoother
);
```

Do not register plugins repeatedly across components.

Centralize registration.

---

# Step 4: Initialize ScrollSmoother Once

Create only one instance.

Example:

```javascript
let smoother;

onMounted(() => {
  smoother = ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 1.2,
    effects: true
  });
});
```

Never create ScrollSmoother inside reusable components.

Never create multiple instances.

Bad:

```javascript
Hero.vue
Features.vue
Gallery.vue
```

each creating:

```javascript
ScrollSmoother.create(...)
```

This is invalid.

---

# Step 5: Build ScrollTriggers After ScrollSmoother

Incorrect:

```javascript
createTriggers();

ScrollSmoother.create(...);
```

Correct:

```javascript
ScrollSmoother.create(...);

createTriggers();
```

Reason:

ScrollSmoother modifies the scroll environment.

Triggers must be calculated afterward.

---

# Step 6: Handle Vue Rendering Timing

A frequent bug source.

Vue may not have finished rendering.

Use:

```javascript
import { nextTick } from "vue";
```

Example:

```javascript
onMounted(async () => {
  await nextTick();

  ScrollSmoother.create(...);

  createTriggers();

  ScrollTrigger.refresh();
});
```

---

# Step 7: Inspect Every pin:true

For each pin section check:

### Height

Bad:

```css
height: 100vh;
```

while animating content beyond viewport.

Prefer:

```css
min-height: 100vh;
```

or dynamic sizing.

---

### Overflow

Bad:

```css
overflow: hidden;
```

on parent containers.

Pinned sections often fail because overflow clips spacer calculations.

---

### Transform

Bad:

```css
transform: translateZ(0);
```

on ancestors.

Also problematic:

```css
transform
filter
perspective
will-change
```

on parent containers.

These create containing blocks and frequently break pin calculations.

---

# Step 8: Detect Nested Pins

Bad:

```html
<section pin>
  <section pin>
  </section>
</section>
```

Nested pinning is one of the most common failure points.

Refactor when possible.

Instead:

```text
Pin Parent

Normal Child Animations
```

Avoid:

```text
Pin Parent
Pin Child
Pin Grandchild
```

---

# Step 9: Use GSAP Context

Every component should clean up.

Example:

```javascript
const ctx = gsap.context(() => {
  // animations
});

onUnmounted(() => {
  ctx.revert();
});
```

Without cleanup:

* duplicated triggers
* refresh corruption
* memory leaks

---

# Step 10: Refresh After Dynamic Content

If content loads asynchronously:

```javascript
await fetchData();

await nextTick();

ScrollTrigger.refresh();
```

Examples:

* CMS data
* API data
* image galleries
* lazy-loaded sections

---

# Step 11: TailwindCSS Rules

Avoid utility classes that introduce unexpected transforms.

Risky examples:

```html
transform
scale-*
rotate-*
translate-*
```

on parent wrappers.

Inspect:

```html
<div class="transform">
```

around pinned sections.

---

Also inspect:

```html
overflow-hidden
overflow-x-hidden
```

These frequently interfere with pin calculations.

---

# Step 12: Horizontal Scroll Sections

Common structure:

```javascript
gsap.to(track, {
  x: () => -(track.scrollWidth - window.innerWidth),
  scrollTrigger: {
    trigger: section,
    pin: true,
    scrub: true
  }
});
```

After ScrollSmoother:

Always test:

* start
* end
* resize
* refresh

Frequently requires:

```javascript
invalidateOnRefresh: true
```

Example:

```javascript
scrollTrigger: {
  trigger: section,
  pin: true,
  scrub: true,
  invalidateOnRefresh: true
}
```

---

# Step 13: Mobile Strategy

Do not assume ScrollSmoother should run on mobile.

Recommended:

```javascript
ScrollTrigger.matchMedia({
  "(min-width: 768px)"() {
    ScrollSmoother.create(...);
  }
});
```

Many premium landing pages disable smoothing on touch devices.

---

# Step 14: Debug Procedure

If a pin breaks:

Disable ScrollSmoother.

```javascript
// ScrollSmoother.create(...)
```

If bug disappears:

Investigate:

1. Nested pins
2. Overflow hidden
3. Ancestor transforms
4. Incorrect DOM wrapper
5. Initialization order

Never randomly tweak values.

Find the structural cause.

---

# Step 15: Golden Implementation Order

Always follow this sequence.

```text
1. Register plugins

2. Wait for Vue render

3. Create ScrollSmoother

4. Create ScrollTriggers

5. Refresh ScrollTrigger

6. Test desktop

7. Test resize

8. Test mobile

9. Test route changes

10. Test async content
```

---

# Anti-Patterns

Never do:

```javascript
ScrollTrigger.create(...)

ScrollSmoother.create(...)
```

Never do:

```javascript
ScrollSmoother.create(...)
```

inside reusable components.

Never do:

```css
overflow: hidden;
```

around pinned parents without validation.

Never do:

```css
transform
```

on ancestors of pinned sections unless required.

Never ignore:

```javascript
ScrollTrigger.refresh();
```

after dynamic layout changes.

Never assume:

```javascript
pin: true
```

will behave identically before and after ScrollSmoother.

Always retest every pinned section.

---

# Production Checklist

Before merging:

* [ ] Single ScrollSmoother instance
* [ ] Correct wrapper/content structure
* [ ] No duplicated plugin registration
* [ ] All pin sections tested
* [ ] No nested pin conflicts
* [ ] No transform conflicts
* [ ] No overflow clipping
* [ ] Refresh after async content
* [ ] Route navigation tested
* [ ] Mobile behavior validated
* [ ] Resize behavior validated
* [ ] Horizontal sections validated
* [ ] GSAP contexts cleaned correctly

If any item fails, do not ship.
