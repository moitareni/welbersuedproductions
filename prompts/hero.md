IMPLEMENTATION PASS — HERO SECTION

Now focus exclusively on the HERO section.

Do not modify the visual language or architecture established by the master specification.

Use the Figma design as the exact visual reference.

==================================================
1. HERO COMPOSITION
==================================================

Reproduce the exact composition shown in Figma.

Preserve:

- logo position
- headline position
- scale
- spacing
- negative space
- decorative elements
- dotted visualizer position
- music clefs
- navigation
- proportions

Do not center or normalize elements that are intentionally positioned asymmetrically.

==================================================
2. WELBER SUED WORDMARK
==================================================

Use the supplied WELBER SUED logo/wordmark asset.

Do not recreate it using text.

Preserve its exact proportions.

==================================================
3. MUSIC CLEFS
==================================================

Use the supplied music-clef SVG assets.

Do not redraw them.

They appear around the WELBER SUED logo.

Create a deliberately low-frame-rate animation.

The animation should resemble an old animated GIF.

Behavior:

- clef appears
- quick visual flash
- clef disappears
- another clef appears
- sequence repeats

Use staggered timing.

Do not make all clefs animate simultaneously.

Use:

- abrupt or very short opacity changes
- subtle scale changes
- very small positional variation if needed

Avoid smooth cinematic fades.

The slightly "broken"/stepped feeling is intentional.

It should feel like an old digital recording interface artifact.

==================================================
4. HERO DOT SPECTRUM
==================================================

This is one of the most important elements in the entire Hero.

I am providing an HTML reference implementation named:

index.html

Use that implementation as the behavioral reference.

Do not replace it with a generic equalizer.

The reference implementation uses a Canvas and dynamically generated vertical dot columns.

The columns use:

- approximately 11px horizontal spacing
- approximately 3px square dots
- approximately 4px vertical gap
- continuous vertical dot stacks
- a subtle baseline
- red coloration
- dynamic height

The visualizer should feel like a field of physical particles organized into vertical columns.

==================================================
5. CURSOR INTERACTION
==================================================

The mouse controls the visualizer.

The primary influence is horizontal.

The strongest deformation should follow the X position of the cursor.

The cursor influence should have:

- a primary Gaussian-like influence
- a secondary surrounding influence
- dynamic width based on cursor agitation

The visualizer should respond to mouse velocity.

Fast movement increases energy.

Slow movement decreases energy.

The animation must not simply translate the entire graph.

Individual columns should react differently depending on their distance from the cursor.

==================================================
6. FLUID DYNAMICS
==================================================

The supplied reference uses spring-like dynamics.

Preserve this behavior.

Columns should not instantly reach their target height.

Instead:

target height
→ spring force
→ velocity
→ damping
→ current height

This creates inertia.

The columns should feel flexible and physical.

Also preserve the procedural noise component.

The noise should introduce subtle irregularity without destroying the grid.

==================================================
7. RIPPLE / TURBULENCE
==================================================

When the cursor is moving quickly, introduce subtle turbulence.

Do not make the effect chaotic.

The purpose is to make the visualization feel alive.

The reference implementation combines:

- procedural noise
- ripple
- mouse energy
- column phase
- spring dynamics

Preserve the overall behavior.

==================================================
8. ENTRANCE ANIMATION
==================================================

The visualizer must not appear all at once.

Create an ignition wave.

The wave begins near the center of the visualization.

It travels outward.

Each column becomes active when the wave reaches it.

Freshly activated columns should briefly produce a brighter/white-hot spark before settling into the normal red appearance.

This should feel like the visualization is powering on.

Do not use one global opacity animation.

==================================================
9. IDLE BEHAVIOR
==================================================

When the cursor stops moving:

the visualization should gradually lose energy.

It should not freeze instantly.

Use a smooth energy decay.

The visualizer should remain subtly alive.

==================================================
10. CLICK INTERACTION
==================================================

The reference implementation contains click shockwaves.

When the user clicks:

create a subtle expanding disturbance.

The disturbance should interact with the columns.

Keep it restrained.

Do not create an obvious giant circle overlay.

==================================================
11. VISUAL TREATMENT
==================================================

Maintain the dark background.

The dot colors should remain in the red family used by the original implementation.

The base should be stronger red.

Upper dots can become slightly lighter.

Freshly ignited columns can briefly become brighter.

Do not add glow unless it is necessary to match the Figma.

The dots should remain crisp.

==================================================
12. RESPONSIVENESS
==================================================

The visualizer must dynamically rebuild according to viewport width.

Do not use a fixed desktop canvas size.

Cap devicePixelRatio appropriately.

The visual density should remain visually consistent on different screen sizes.

==================================================
13. IMPORTANT
==================================================

The provided index.html is a behavioral reference, not a suggestion.

Preserve the important behavior of that implementation while integrating it cleanly into the React application.

Do not reduce the effect to:

"red dots that move when the mouse moves."

The intended result is a fluid, spring-based, noisy, interactive dot-spectrum system.