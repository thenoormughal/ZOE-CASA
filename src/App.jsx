
import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Imagine from './sections/Imagine'
import Explore from './sections/Explore'
import Feel from './sections/Feel'
import Preloader from './components/Preloader'
import Header from './components/Header'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      anchors: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const update = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [])

  const sections = [
  {
    id: 'create',
    title: 'Create.',
    label: '04 / The Invitation',
  },
]

  return (
    <>
      <Preloader />
      <Header />

      <main>
        <Imagine />
        <Explore />
        <Feel />
        {sections.map((item) => (
          <section
            key={item.id}
            id={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '24px',
              textAlign: 'center',
            }}
          >
            <span className="section-label">
              {item.label}
            </span>

            <h1 className="editorial-title">
              {item.title}
            </h1>

            <span className="section-label">
              Spaces with a Soul.
            </span>
          </section>
        ))}
      </main>
    </>
  )
}
