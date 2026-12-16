
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
import '../styles/explore.css'

gsap.registerPlugin(ScrollTrigger)

const doorColors = [
  '#b9a68d', '#8e8c80', '#d1c4b2',
  '#9c8268', '#b3afa3', '#77736b'
]

const projectCovers = {
  'hmr-apartment': `${import.meta.env.BASE_URL}assets/projects/hmr-apartment/cover.png`,
  'emaar-apartment': `${import.meta.env.BASE_URL}assets/projects/emaar-apartment/cover.png`,
  'hussayn-residence': `${import.meta.env.BASE_URL}assets/projects/hussayn-residence/cover.png`,
  'aa-residencia-office': `${import.meta.env.BASE_URL}assets/projects/aa-residencia-office/cover.png`

}

function ArchitecturalDoor({ project, index, onSelect }) {
  const cover = projectCovers[project.slug]

  return (
    <button
      className={`project-portal ${cover ? 'has-project-cover' : ''}`}
      style={{
        '--door-color': doorColors[index % doorColors.length],
        '--door-index': index
      }}
      onClick={e => onSelect(project, e.currentTarget)}
      aria-label={`Explore ${project.title}`}
    >
      <div className="portal-index">
        <span>FIG. {project.id}</span>
        <ArrowUpRight size={14} />
      </div>

      <div className="portal-architecture">
        <div className="portal-shadow" />

        <div className="portal-frame">
          <div className="portal-interior">
            {project.images?.length > 0 ? (
              <img
                src={project.images[0]}
                alt={project.title}
                loading="lazy"
              />
            ) : (
              <div className="portal-placeholder">
                <div className="interior-ceiling" />
                <div className="interior-wall" />
                <div className="interior-floor" />
                <div className="interior-window" />
                <div className="interior-console" />
                <span>{project.id}</span>
              </div>
            )}
          </div>

          <div className="portal-door">
            {cover ? (
              <img
                className="portal-cover-image"
                src={cover}
                alt={`${project.title} architectural sketch`}
                loading="lazy"
                draggable={false}
              />
            ) : (
              <>
                <div className="door-panel" />
                <div className="door-handle" />
              </>
            )}
          </div>
        </div>

        <div className="portal-platform" />
      </div>

      <div className="portal-caption">
        <span className="portal-name">
          {project.title}
        </span>

        <span className="portal-action">
          EXPLORE SPACE
          <ArrowUpRight size={12} />
        </span>
      </div>
    </button>
  )
}

export default function Explore() {
  const section = useRef(null)
  const transition = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

    const ctx = gsap.context(() => {
      gsap.from('.explore-title', {
        y: 90,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section.current,
          start: 'top 80%',
          once: true
        }
      })

      gsap.from('.project-portal', {
        y: 70,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.explore-portals',
          start: 'top 90%',
          once: true
        }
      })
    }, section)

    return () => ctx.revert()
  }, [])

  useEffect(
    () => () => transition.current?.kill(),
    []
  )

  function select(project, el) {
    if (transition.current) return

    const go = () =>
      navigate(`/projects/${project.slug}`)

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      go()
      return
    }

    transition.current = gsap
      .timeline({ onComplete: go })
      .to(el.querySelector('.portal-door'), {
        rotationY: -110,
        duration: 0.45
      })
      .to(
        section.current,
        { opacity: 0, duration: 0.3 },
        '-=.1'
      )
  }

  return (
    <section
      id="explore"
      className="explore-section"
      ref={section}
    >
      <div
        className="explore-grid"
        aria-hidden="true"
      />

      <div className="explore-meta">
        <span>02 / THE EXPERIENCE</span>
        <span>SELECTED WORKS / 01 — 06</span>
      </div>

      <div className="explore-heading">
        <h2 className="explore-title">
          Explore.
        </h2>

        <div className="explore-subtitle">
          <span>EVERY SPACE TELLS A STORY.</span>
          <span>STEP INSIDE OUR WORLD.</span>
        </div>
      </div>

      <div className="explore-portals">
        {projects.map((project, index) => (
          <ArchitecturalDoor
            key={project.id}
            project={project}
            index={index}
            onSelect={select}
          />
        ))}
      </div>

      <div className="explore-bottom">
        <span>
          RESIDENTIAL / CORPORATE / COMMERCIAL
        </span>

        <a href="#feel">
          DISCOVER THE DETAILS
          <ArrowRight size={14} />
        </a>
      </div>
    </section>
  )
}
