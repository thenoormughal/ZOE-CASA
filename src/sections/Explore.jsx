
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowLeft, ArrowRight, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
import '../styles/explore.css'

gsap.registerPlugin(ScrollTrigger)

const doorColors = [
  '#b9a68d',
  '#8e8c80',
  '#d1c4b2',
  '#9c8268',
  '#b3afa3',
  '#77736b',
]

function ArchitecturalDoor({ project, index, onSelect }) {
  return (
    <button
      className="project-portal"
      style={{
        '--door-color': doorColors[index % doorColors.length],
        '--door-index': index,
      }}
      onClick={() => onSelect(project)}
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
            <div className="door-panel" />
            <div className="door-handle" />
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

function ProjectGallery({ project, onClose, onNavigate }) {
  const [imageIndex, setImageIndex] = useState(0)
  const dialog = useRef(null)
  const images = project.images || []

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  function changeImage(direction) {
    if (!images.length) return

    setImageIndex((current) =>
      (current + direction + images.length) % images.length
    )
  }

  return (
    <dialog
      ref={dialog}
      className="project-gallery"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className="gallery-top">
        <span>ZOE CASA / SELECTED WORKS</span>

        <button
          className="gallery-close"
          onClick={onClose}
          aria-label="Close project"
          autoFocus
        >
          <X size={24} />
        </button>
      </div>

      <div className="gallery-content">
        <div className="gallery-information">
          <span className="gallery-index">
            PROJECT / {project.id}
          </span>

          <h2>{project.title}</h2>

          {project.description && (
            <p>{project.description}</p>
          )}

          {project.location && (
            <p>Location — {project.location}</p>
          )}

          {project.scope && (
            <p>Scope — {project.scope}</p>
          )}
        </div>

        <div className="gallery-visual">
          {images.length > 0 ? (
            <img
              src={images[imageIndex]}
              alt={`${project.title} — view ${imageIndex + 1}`}
            />
          ) : (
            <div className="gallery-placeholder">
              <div className="gallery-outline" />

              <span className="gallery-large-number">
                {project.id}
              </span>

              <span>PROJECT ARCHIVE / COMING SOON</span>
            </div>
          )}

          {images.length > 1 && (
            <div className="gallery-image-controls">
              <button
                onClick={() => changeImage(-1)}
                aria-label="Previous image"
              >
                <ArrowLeft size={20} />
              </button>

              <span>
                {imageIndex + 1} / {images.length}
              </span>

              <button
                onClick={() => changeImage(1)}
                aria-label="Next image"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="gallery-bottom">
        <button onClick={() => onNavigate(-1)}>
          <ArrowLeft size={18} />
          PREVIOUS PROJECT
        </button>

        <button onClick={() => onNavigate(1)}>
          NEXT PROJECT
          <ArrowRight size={18} />
        </button>
      </div>
    </dialog>
  )
}

export default function Explore() {
  const section = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from('.explore-title', {
        y: 90,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section.current,
          start: 'top 80%',
          once: true,
        },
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
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  function navigateProject(direction) {
    const currentIndex = projects.findIndex(
      (project) => project.id === selectedProject.id
    )

    const nextIndex =
      (currentIndex + direction + projects.length) %
      projects.length

    setSelectedProject(projects[nextIndex])
  }

  return (
    <section
      id="explore"
      className="explore-section"
      ref={section}
    >
      <div className="explore-grid" aria-hidden="true" />

      <div className="explore-meta">
        <span>02 / THE EXPERIENCE</span>
        <span>SELECTED WORKS / 01 — 06</span>
      </div>

      <div className="explore-heading">
        <h2 className="explore-title">Explore.</h2>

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
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      <div className="explore-bottom">
        <span>RESIDENTIAL / CORPORATE / COMMERCIAL</span>

        <a href="#feel">
          DISCOVER THE DETAILS
          <ArrowRight size={14} />
        </a>
      </div>

      {selectedProject && (
        <ProjectGallery
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={navigateProject}
        />
      )}
    </section>
  )
}
