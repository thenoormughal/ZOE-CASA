import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import '../styles/about.css'

const asset = name => `${import.meta.env.BASE_URL}assets/founder/${name}.webp`
const journey = [
  ['01 / THE FOUNDATION', 'Architectural expertise', 'PCATP-licensed architect.'],
  ['02 / THE EXPERIENCE', 'Corporate design', 'Professional experience across various architectural and design firms.'],
  ['03 / 2026', 'The birth of Zoe Casa', 'An independent interior design studio.'],
  ['04 / THE VISION', 'Spaces with a Soul', 'Thoughtful residential, corporate and commercial interiors.'],
]
const photographs = [
  ['sketching', 'The first lines'], ['site', 'On-site coordination'], ['materials', 'Material exploration'],
  ['planning', 'Design development'], ['details', 'Attention to detail'], ['studio', 'Inside the studio'],
]
export default function AboutPage() {
  const root = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const nodes = root.current.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('about-pending')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08 })
    nodes.forEach(node => { if (node.getBoundingClientRect().top > window.innerHeight) node.classList.add('about-pending'); observer.observe(node) })
    return () => { observer.disconnect(); nodes.forEach(node => node.classList.remove('about-pending')) }
  }, [])
  return (
    <article className="zc-about" ref={root}>
      <div className="about-topline"><span>ZOE CASA / ABOUT</span><span>KARACHI, PAKISTAN</span></div>
      <div className="about-hero">
        <figure className="about-portrait"><img src={asset('portrait')} alt="Stylized founder portrait in a charcoal blazer" /><figcaption>01 / THE FOUNDER · AI-STYLED PORTRAIT</figcaption></figure>
        <div className="about-bio">
          <div className="about-rule">THE MIND BEHIND THE SPACES</div>
          <h1>Safia<br />Saleem.</h1>
          <div className="about-role">FOUNDER, ZOE CASA<br />PCATP-LICENSED ARCHITECT</div>
          <h2>From experience to independence.<br />From vision to reality.</h2>
          <p>Before establishing Zoe Casa, Safia Saleem built her professional career across various architectural and design firms, contributing to a diverse portfolio of corporate projects.</p>
          <p>In 2026, she established Zoe Casa — an independent interior design studio bringing together architectural expertise, creative exploration and practical execution.</p>
        </div>
      </div>
      <div className="about-journey" data-reveal>
        <div className="about-rule">02 / THE JOURNEY</div>
        <div className="about-timeline">{journey.map(([label,title,body]) => <div key={label}><span>{label}</span><h3>{title}</h3><p>{body}</p></div>)}</div>
      </div>
      <div className="about-work" data-reveal>
        <div className="about-rule">03 / BEYOND THE DESK</div>
        <h2>Design is a process.</h2>
        <div className="about-gallery">{photographs.map(([name,label]) => <figure key={name}><div><img src={asset(name)} alt={label} loading="lazy" /></div><figcaption>{label}</figcaption></figure>)}</div>
      </div>
      <div className="about-philosophy" data-reveal>
        <div className="about-rule">04 / THE PHILOSOPHY</div>
        <div className="about-philosophy-grid"><h2>Spaces with<br />a Soul.</h2><p>An approach to design where every detail has a purpose, every space has an identity, and every project begins with understanding the people who will experience it.</p></div>
      </div>
      <div className="about-cta" data-reveal><span>05 / THE NEXT CHAPTER</span><h2>Let's create something meaningful.</h2><Link to="/#create">START YOUR PROJECT <ArrowUpRight size={18}/></Link></div>
    </article>
  )
}
