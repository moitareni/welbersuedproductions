IMPLEMENTATION PASS — PORTFOLIO SECTION

Now focus exclusively on the PORTFOLIO section.

This is one of the most interactive sections of the website.

Do not simplify the interaction model.

==================================================
1. SECTION HEADER
==================================================

Reproduce the Figma composition exactly.

The "TÁ GRAVANDO" badge must use the same blinking behavior established in the About section.

The red dot must blink with abrupt ON/OFF transitions.

The dotted background pattern must use the supplied SVG.

Do not recreate it.

The dividing line below/around the headline should be implemented in code.

It must be:

- extremely thin
- low opacity
- subtle

It should not become a dominant divider.

==================================================
2. MUSIC PLAYER
==================================================

The music player is a central interactive element.

The tracks are positioned using 3D perspective.

The current track is flat and front-facing.

Neighboring tracks are positioned with perspective.

The player should visually communicate depth.

Do not implement this as a standard horizontal carousel.

Do not simply swap the content.

==================================================
3. TRACK STATES
==================================================

At minimum, the player has:

- previous track
- current track
- next track

The current track is visually dominant.

The current track has the play control.

When the user presses play:

play the actual audio.

Do not simulate playback.

Maintain an actual audio state.

==================================================
4. TRACK TRANSITION
==================================================

When moving to the next track:

The current track leaves the central position.

It moves downward/backward into the perspective position.

The next track, which was previously positioned to the right/in perspective, moves into the central position.

It becomes flat/front-facing.

This should feel like a physical 3D card system.

The animation should involve:

- translation
- rotation
- scale/depth
- perspective
- subtle opacity changes only when useful

Do not crossfade cards.

Do not instantly replace the DOM content.

Animate the spatial relationship.

Use GSAP.

==================================================
5. PHYSICAL FEEL
==================================================

The cards should feel like physical surfaces existing in 3D space.

Avoid linear movement.

Use carefully chosen easing.

The movement should have a controlled sense of inertia.

The central card should settle naturally.

==================================================
6. AUDIO VISUALIZER
==================================================

There is a dotted-bar visualizer next to the Portfolio heading.

This visualizer is NOT mouse controlled.

It is audio controlled.

Use the Web Audio API.

Create an AudioContext and AnalyserNode.

Analyze the actual playing track.

Map frequency-domain data into the vertical dot columns.

The visualizer should behave like an actual frequency spectrum.

Use:

- low frequency data
- mid frequency data
- high frequency data
- smoothing
- damping
- responsive movement

The animation should remain visually consistent with the Hero visualizer.

However:

Hero:
mouse-driven

Portfolio:
audio-driven

These are two different controllers driving a similar visual language.

==================================================
7. AUDIO STATE
==================================================

When audio begins:

the visualizer becomes active.

When audio becomes quiet:

the visualization decreases naturally.

When audio stops:

return to a subtle idle state.

When changing tracks:

smoothly transition the visualizer from one audio signal to the next.

Avoid abrupt visual resets.

==================================================
8. TRACK METADATA
==================================================

The UI should be data-driven.

Create a track data structure containing information such as:

- title
- artist/project
- audio source
- cover/artwork if applicable
- metadata needed by the UI

Do not hardcode every track directly into the JSX.

==================================================
9. INTERACTION
==================================================

The play button must be a real interactive control.

Support:

- play
- pause
- next
- previous where applicable

Maintain correct state.

The selected track should always be visually synchronized with the audio being played.

==================================================
10. PERFORMANCE
==================================================

Do not put the audio analyser values into React state on every animation frame.

Use refs / animation loops.

The visualizer should render independently.

==================================================
11. DESIGN FIDELITY
==================================================

The player should visually remain faithful to the Figma.

Do not add conventional:

- progress bars
- volume controls
- large transport panels
- unnecessary metadata

unless they exist in the design.

Do not turn the player into a generic Spotify-like interface.

The player is part of the art direction.