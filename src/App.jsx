
import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Imagine from './sections/Imagine'
import Explore from './sections/Explore'
import Feel from './sections/Feel'
import Preloader from './components/Preloader'
import Header from './components/Header'
import Create from './sections/Create'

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


  return (
    <>
      <Preloader />
      <Header />

      <main>
        <Imagine />
        <Explore />
        <Feel />
        <Create />
      </main>
    </>
  )
}
