import { useState, useEffect, useRef, useCallback } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, ArrowDownRight } from 'lucide-react'
import MaterialComposition, { MaterialSwatch } from '../components/MaterialComposition'
import { materialStudies } from '../data/materialStudies'
import '../styles/feel.css'

const DURATION = 15
const spaces = ['Living room','Reception','Kitchen','Lounge','Bedroom','Dressing room']
function Comparison({ index, elapsedRef, reducedMotion, macro, outgoing }) {
  const study = materialStudies[index]
  return <div className="feel-slide">
    <div className="feel-study-heading">{spaces[index]} / {study.title}</div>
    <div className="feel-comparison">
      {study.options.map((option,i)=><article className="feel-option" key={option.name}>
        <div className="feel-visual">
          <span className="feel-option-number">OPTION {i?'B':'A'}</span>
          <div className="feel-canvas"><MaterialComposition option={option} elapsedRef={elapsedRef} reducedMotion={reducedMotion || outgoing}/></div>
          <div className={`feel-macro ${macro?'visible':''}`}>
            <MaterialSwatch type={option.texture}/>
            <span>{option.annotation}</span>
          </div>
          <span className="feel-annotation">{option.annotation}</span>
        </div>
        <h3>{option.name}</h3>
        <div className="feel-description"><h4>WHY CHOOSE IT?</h4><p>{option.benefit}</p></div>
        <div className="feel-description"><h4>WHAT TO CONSIDER</h4><p>{option.consideration}</p></div>
        <div className="feel-recommendation"><h4>BEST SUITED FOR</h4><p>{option.bestFor}</p></div>
      </article>)}
      <span className="feel-versus">VS</span>
    </div>
  </div>
}
export default function Feel(){
  const section = useRef(null), elapsed = useRef(0), frozen = useRef(0), bar = useRef(null), touch = useRef(null), lock = useRef(false), timer = useRef(null)
  const [index,setIndex]=useState(0), [previous,setPrevious]=useState(null), [phase,setPhase]=useState(0), [visible,setVisible]=useState(false)
  const [reduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [playing,setPlaying]=useState(!reduced)
  const total=materialStudies.length
  const change=useCallback(next=>{
    next=(next+total)%total
    if(lock.current || next===index)return
    frozen.current=elapsed.current
    elapsed.current=0
    if(bar.current)bar.current.style.width='0%'
    setPhase(0)
    if(!reduced){lock.current=true;setPrevious(index);timer.current=setTimeout(()=>{setPrevious(null);lock.current=false},1200)}
    setIndex(next)
  },[index,total,reduced])
  useEffect(()=>{const observer=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{threshold:.1});if(section.current)observer.observe(section.current);return()=>observer.disconnect()},[])
  useEffect(()=>()=>clearTimeout(timer.current),[])
  useEffect(()=>{
    if(!playing || !visible || previous!==null)return
    let frame,last
    const tick=now=>{
      if(last!==undefined)elapsed.current+=Math.min((now-last)/1000,.1)
      last=now
      const t=elapsed.current
      setPhase(t<3?0:t<12?1:2)
      if(bar.current)bar.current.style.width=`${Math.min(100,t/DURATION*100)}%`
      if(t>=DURATION){change(index+1);return}
      frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return()=>cancelAnimationFrame(frame)
  },[playing,visible,previous,index,change])
  return <section id="feel" className="feel-section" ref={section}>
    <div className="feel-meta"><span>03 / THE DETAILS</span><span>MATERIAL INTELLIGENCE</span></div>
    <h2 className="feel-title">Feel.</h2><p className="feel-tagline">THE DIFFERENCE IS IN THE DETAILS.</p>
    <div className="feel-filters" aria-label="Material categories">{materialStudies.map((s,i)=><button key={s.id} className={i===index?'active':''} aria-pressed={i===index} disabled={previous!==null} onClick={()=>change(i)}>{s.title}</button>)}</div>
    <div className="feel-phase">{['01 — THE FINISHED INTERIOR','02 — MACRO MATERIAL DETAILING','03 — COMPARE THE EXPERIENCE'][phase]}</div>
    <div className="feel-viewport" onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touch.current===null)return;const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>65)change(index+(d>0?1:-1));touch.current=null}}>
      {previous!==null&&<div className="feel-outgoing" aria-hidden="true"><Comparison index={previous} elapsedRef={frozen} reducedMotion outgoing macro={false}/></div>}
      <div key={index} className={previous!==null?'feel-incoming':''}><Comparison index={index} elapsedRef={elapsed} reducedMotion={reduced || !visible} macro={phase===1 || reduced}/></div>
    </div>
    <div className="feel-controls"><span>{String(index+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</span><span>DESIGN WITH PURPOSE.</span><div><button aria-label="Previous comparison" onClick={()=>change(index-1)} disabled={previous!==null}><ArrowLeft size={17}/></button><button aria-label={playing?'Pause':'Play'} onClick={()=>setPlaying(v=>!v)}>{playing?<Pause size={17}/>:<Play size={17}/>}</button><button aria-label="Next comparison" onClick={()=>change(index+1)} disabled={previous!==null}><ArrowRight size={17}/></button></div></div>
    <div className="feel-progress"><div ref={bar}/></div>
    <div className="feel-bottom"><span>TEXTURE / FORM / CHARACTER</span><a href="#create">LET'S CREATE SOMETHING <ArrowDownRight size={16}/></a></div>
  </section>
}
