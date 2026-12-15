import { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom'

import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Imagine from './sections/Imagine'
import Explore from './sections/Explore'
import Feel from './sections/Feel'
import Create from './sections/Create'
import Preloader from './components/Preloader'
import Header from './components/Header'
import ProjectPage from './pages/ProjectPage'
import Footer from './components/Footer'
import Services from './sections/Services';

gsap.registerPlugin(ScrollTrigger)

function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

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

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView()
      } else {
        window.scrollTo(0, 0)
      }

      ScrollTrigger.refresh()
    })

    return () => cancelAnimationFrame(frame)
  }, [hash])

  return (
    <>
      <Preloader />
      <Header />

      <main>
        <Imagine />
        <Services />
        <Explore />
        <Feel />
        <Create />
      </main>

      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects/:slug"
          element={<ProjectPage />}
        />

        <Route
          path="/projects/funation"
          element={
            <Navigate
              to="/projects/funation-esac"
              replace
            />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}