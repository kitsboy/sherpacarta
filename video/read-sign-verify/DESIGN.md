# DESIGN.md — SherpaCarta 65s (Read. Sign. Verify.)

Same house palette and type as the 2-min film: near-black `#030605`, emerald `#14d492` / `#3de0a8` / `#9ff5d0`, gold `#e8c040` for the stamp; Cormorant Garamond titles, DM Mono labels, Outfit UI text. Calm, slow fades (0.6–1.3 s, sine/power2), one idea per beat, no zooms, no music, no hype.

## Layout
- 1920×1080, 30 fps, 65 s. Persistent top-left mark `SHERPACARTA · WHAT IT IS`; 3 px emerald progress line at the bottom.
- Captions: serif 44 px, bottom-centre on `rgba(3,6,5,.6)` pill, one line, burned in (sound-off friendly).
- Scene clips switch at low-motion points between voice segments; inner elements fade/rise in on their own GSAP timeline.

## What NOT to Do
- No fake metrics, no "millions of users", no claimed Bitcoin confirmation while pending.
- No blue SaaS palette, no busy motion, no character animation.
- No page that implies global signup totals (the film says "local signatures stay on your device" in the site copy; here: local sign only).
