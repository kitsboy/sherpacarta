/**
 * CopyCitation — a Magic-UI-style copy-to-clipboard micro-interaction for the
 * SHA-256 citation (the proof's fingerprint) shown on /verify.
 *
 * Apple-grade rules:
 *  - One gesture, instant feedback: icon swaps to a check and a "Copied" label
 *    fades in, then reverts. Uses the shared family spring (snappy) so the pop
 *    reads as a deliberate confirmation, never a page shake.
 *  - Honours prefers-reduced-motion: the success state appears instantly
 *    (opacity only, no travel).
 *  - Copies the exact `value` string; failure falls back to execCommand and
 *    reports an honest error.
 */
import { useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { spring, dur, ease } from '../../lib/motion'

const REDUCED =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const SUCCESS_MS = 2000

export default function CopyCitation({ value, label = 'Copy citation', copied = 'Copied' }) {
  const [state, setState] = useState('idle') // idle | copying | done | error
  const timer = useRef(null)

  const copy = useCallback(async () => {
    const text = String(value ?? '')
    if (!text) return
    setState('copying')
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        // Fallback for restricted contexts (iframe, non-secure origin).
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(ta)
        if (!ok) throw new Error('copy blocked')
      }
      setState('done')
    } catch {
      setState('error')
      return
    }
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), SUCCESS_MS)
  }, [value])

  const isBusy = state === 'copying'

  return (
    <button
      type="button"
      className="copy-citation"
      data-copy-state={state}
      data-testid="copy-citation"
      aria-live="polite"
      onClick={copy}
      disabled={isBusy}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === 'done' ? (
          <motion.span
            key="ok"
            className="copy-citation-ok"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: REDUCED ? dur.instant : dur.fast,
              ease: ease.standard,
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{copied}</span>
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            className="copy-citation-idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: REDUCED ? dur.instant : dur.fast,
              ease: ease.standard,
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
            <span>{state === 'error' ? 'Try again' : state === 'copying' ? 'Copying…' : label}</span>
          </motion.span>
        )}
      </AnimatePresence>
      <motion.span
        className="copy-citation-swell"
        aria-hidden="true"
        layout
        transition={REDUCED ? { duration: 0 } : spring.snappy}
      />
    </button>
  )
}
