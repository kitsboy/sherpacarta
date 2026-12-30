/**
 * Shared motion tokens (family apple-grade-ui-motion set).
 * Consumed by the React surfaces this repo does render (currently the
 * `/verify` surface). The same curves live as CSS custom properties on
 * `public/sc-main.css :root` for the static landing page:
 *   --ease-out-expo / --ease-in-out-quart / --ease-spring-soft / --ease-standard
 *   --dur-instant / --dur-fast / --dur-base / --dur-slow / --dur-hero
 */

export const ease = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.76, 0, 0.24, 1],
  standard: [0.4, 0, 0.2, 1],
} as const

export const spring = {
  soft: { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 },
  snappy: { type: 'spring', stiffness: 420, damping: 30, mass: 0.8 },
  settle: { type: 'spring', stiffness: 180, damping: 24, mass: 1 },
} as const

export const dur = { instant: 0, fast: 0.18, base: 0.24, slow: 0.42, hero: 0.7 } as const
