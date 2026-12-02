import { useEffect, useRef } from 'react'
import './opening-intro.css'

export default function OpeningIntro({ onDismiss }) {
  const skipButton = useRef(null)

  function dismiss(moveFocus = false) {
    onDismiss(moveFocus || document.activeElement === skipButton.current)
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      onDismiss(document.activeElement === skipButton.current)
    }, 2700)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onDismiss(true)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onDismiss])

  return (
    <section
      className="opening-intro"
      aria-label="Opening introduction"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      <div className="opening-intro__brand">
        <div className="opening-intro__emblem" aria-hidden="true">
          <span className="opening-intro__glow" />
          <span className="opening-intro__echo" />
          <span className="opening-intro__ring" />
          <img src="/images/opening-logo.webp" alt="" width="124" height="124" fetchPriority="high" />
        </div>
        <strong>Shivanandi Borewell Point</strong>
        <div className="opening-intro__services">
          <p>Point identification &amp; drilling</p>
          <p>Camera scanning, recharge &amp; repair</p>
          <small>Serving Bengaluru</small>
        </div>
      </div>
      <button ref={skipButton} className="opening-intro__skip" type="button" onClick={() => dismiss(true)}>
        Skip intro
      </button>
    </section>
  )
}
