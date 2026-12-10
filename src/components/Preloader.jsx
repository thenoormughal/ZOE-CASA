
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Preloader() {
  const container = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(container.current, { display: 'none' })
        return
      }

      const timeline = gsap.timeline()

      timeline
        .fromTo(
          '.architecture-line',
          { strokeDashoffset: 1000 },
          {
            strokeDashoffset: 0,
            duration: 1.5,
            stagger: 0.12,
            ease: 'power2.inOut',
          }
        )
        .fromTo(
          '.preloader-brand',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          '.preloader-tagline',
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          '-=0.2'
        )
        .to(container.current, {
          yPercent: -100,
          duration: 1,
          delay: 0.5,
          ease: 'power4.inOut',
        })
        .set(container.current, {
          display: 'none',
        })
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <div
      className="preloader"
      ref={container}
      aria-hidden="true"
    >
      <div className="preloader-content">
        <svg
          className="preloader-architecture"
          viewBox="0 0 300 300"
          fill="none"
        >
          <g
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          >
            <path
              className="architecture-line"
              d="M150 30 L260 90 L150 150 L40 90 Z"
            />
            <path
              className="architecture-line"
              d="M40 90 V210 L150 270 V150"
            />
            <path
              className="architecture-line"
              d="M260 90 V210 L150 270"
            />
            <path
              className="architecture-line"
              d="M95 120 V240 M205 120 V240"
            />
            <path
              className="architecture-line"
              d="M40 150 L150 210 L260 150"
            />
            <path
              className="architecture-line"
              d="M150 30 V150"
            />
          </g>
        </svg>

        <div className="preloader-brand">
          zoe casa.
        </div>

        <p className="preloader-tagline">
          Spaces with a Soul.
        </p>
      </div>

      <span className="preloader-index">
        ZOE CASA / DESIGN IN MOTION
      </span>
    </div>
  )
}
