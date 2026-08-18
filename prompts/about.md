IMPLEMENTATION PASS — ABOUT SECTION

Now focus exclusively on the ABOUT section.

Use the Figma design as the exact visual reference.

Do not redesign the composition.

==================================================
1. RECORDING BADGE
==================================================

The badge above the headline contains:

"TÁ GRAVANDO"

and a red recording indicator.

The red indicator must blink.

IMPORTANT:

This must NOT be a smooth fade.

The behavior is:

ON
OFF
ON
OFF

with an abrupt transition.

There should be no visible interpolation.

It should resemble a physical recording indicator.

Keep the blink subtle.

==================================================
2. RED ATMOSPHERIC LIGHTS
==================================================

The section contains subtle red points of light.

These can be generated programmatically.

They must be subtle.

Low opacity.

Small scale.

Slightly irregular.

They should have subtle noise rather than perfect periodic motion.

Do not turn them into stars.

Do not cover the entire background.

Use them only where the Figma design indicates them.

They act partly as atmospheric transition elements between sections.

Their presence should be felt more than noticed.

==================================================
3. ABOUT IMAGE
==================================================

The main image appears static in the Figma.

In the implementation, it must enter through a ScrollTrigger-driven 3D perspective animation.

The image should initially feel like it is tilted downward/away from the viewer.

As the user scrolls into the section:

- the image begins below its final orientation
- the top edge gradually rises
- perspective changes
- the image rotates upward
- the image approaches its final frontal orientation
- it settles exactly into the Figma position

The user should perceive a physical object/image rising into position.

Do NOT simply:

opacity 0 → opacity 1

Do NOT simply rotate the image once.

Use actual perspective.

Use GSAP + ScrollTrigger.

The transformation should be tied to scroll progress.

==================================================
4. IMAGE CORNERS
==================================================

The image has rounded corners.

Preserve the exact visual corner radius from Figma.

Do not make it excessively rounded.

==================================================
5. MOTION CHARACTER
==================================================

The image transition should feel:

- physical
- smooth
- controlled
- premium
- slightly cinematic

The animation should not feel like a generic website reveal.

==================================================
6. SECTION TRANSITION
==================================================

The atmospheric red lights should help visually bridge the About section into the following content.

Do not introduce a hard visual break.

The transition should feel continuous.