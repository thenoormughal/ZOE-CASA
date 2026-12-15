import HouseConstruction from '../components/HouseConstruction'
import '../styles/imagine.css'

export default function Imagine() {
  return (
    <section id="imagine" className="imagine-section">
      <div className="imagine-meta">
        <span>01 / THE DESIGN JOURNEY</span>
        <span>IMAGINATION IN MOTION</span>
      </div>

      <div className="imagine-grid" aria-hidden="true" />

      <div className="imagine-title-wrapper">
        <h1 className="imagine-title">Imagine.</h1>
      </div>

      <div className="imagine-model">
        <HouseConstruction />
      </div>

      <div className="imagine-left">
        <span>DESIGN CONSULTANCY</span>
        <span>INTERIOR ARCHITECTURE</span>
        <span>&amp; TURNKEY EXECUTION</span>
      </div>

      <div className="imagine-right">
        <span>FIG. 01 — FROM THOUGHT TO FORM</span>
        <span>CONCEPT / DESIGN / EXECUTION</span>
      </div>

      <a href="#explore" className="imagine-scroll">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
      </a>
    </section>
  )
}
