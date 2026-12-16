import {useEffect,useRef,useState} from 'react'
import {Link,useParams,Navigate} from 'react-router-dom'
import {projects} from '../data/projects'
import BeforeAfter from '../components/BeforeAfter'
import '../styles/project.css'
import '../styles/hussayn-slider.css'
export default function ProjectPage(){const {slug}=useParams();const index=projects.findIndex(p=>p.slug===slug);const p=projects[index];useEffect(()=>{window.scrollTo(0,0);if(!p)return;const old=document.title;document.title=`${p.title} | ZOE CASA`;return()=>{document.title=old}},[p]);if(!p)return <Navigate to="/#explore" replace/>;const next=projects[(index+1)%projects.length];if(p.slug==='aa-residencia-office')return <AAPage key={slug} p={p} next={next}/>;if(p.slug==='hussayn-residence')return <HussaynPage key={slug} p={p} next={next}/>;if(p.slug==='emaar-apartment')return <EmaarPage key={slug} p={p} next={next}/>;if(p.slug==='hmr-apartment')return <HmrPage key={slug} p={p} next={next}/>;const facts=[['Location',p.location],['Scope',p.scope],['Area',p.area],['Completion',p.year]].filter(([,v])=>v);return <div className="pp" key={slug}><header className="pp-header"><Link className="pp-logo" to="/">zoe casa.</Link><Link to="/#explore">← ALL PROJECTS</Link></header><main><div className="pp-intro"><p className="pp-kicker">SELECTED WORK / {p.id}</p><h1>{p.title}.</h1><p className="pp-kicker">ARCHITECTURAL PORTFOLIO</p></div><div className="pp-hero">{p.images[0]?<img src={p.images[0]} alt={p.title}/>:<div className="pp-placeholder"><span>{p.id}</span><p>PROJECT ARCHIVE / COMING SOON</p></div>}</div>{facts.length>0&&<div className="pp-facts">{facts.map(([label,value])=><div key={label}><p className="pp-kicker">{label}</p>{value}</div>)}</div>}{p.description&&<section className="pp-block pp-story"><p className="pp-kicker">THE CONCEPT</p><div><h2>Behind the design.</h2><p>{p.description}</p></div></section>}{p.images.length>1&&<section className="pp-block"><p className="pp-kicker">DESIGN PORTFOLIO</p><h2>Inside the space.</h2><ProjectSlider key={slug} images={p.images.slice(1)} title={p.title}/></section>}{p.materials.length>0&&<section className="pp-block pp-materials"><p className="pp-kicker">MATERIAL LANGUAGE</p><h2>Beauty in the details.</h2><div className="pp-gallery">{p.materials.map((m,i)=><figure key={i}><img src={m.image} alt={m.name} loading="lazy"/><figcaption>{m.name}</figcaption></figure>)}</div></section>}{p.beforeAfter&&<BeforeAfter key={slug} {...p.beforeAfter}/>}{p.bts.length>0&&<section className="pp-block"><p className="pp-kicker">BEHIND THE SCENES</p><h2>In the making.</h2><ProjectSlider images={p.bts.filter(m=>m.type!=='video').map(m=>m.src)} title={`${p.title} — site progress`} monochrome/>{p.bts.filter(m=>m.type==='video').map((m,i)=><video key={i} src={m.src} controls playsInline preload="metadata"/>)}</section>}<div className="pp-block pp-next"><p className="pp-kicker">CONTINUE EXPLORING / NEXT PROJECT</p><Link to={`/projects/${next.slug}`}><h2>{next.title} ↗</h2></Link></div><div className="pp-cta"><p className="pp-kicker">YOUR SPACE. YOUR STORY.</p><h2>Let's create yours.</h2><Link to="/#create">START YOUR PROJECT ↗</Link></div></main><footer className="pp-header"><span>zoe casa.</span><span>SPACES WITH A SOUL.</span></footer></div>}

function HmrPage({p,next}) {
 return <div className="pp hmr">
 <header className="pp-header"><Link className="pp-logo" to="/">zoe casa.</Link><Link to="/#explore">← ALL PROJECTS</Link></header>
 <main>
 <div className="pp-intro"><p className="pp-kicker">SELECTED WORK / 04 — RESIDENTIAL INTERIORS</p><h1>HMR Apartment.</h1><p className="hmr-sub">The Art of Warm Living.</p></div>
 <figure className="hmr-hero"><img src={p.images[0]} alt="HMR living and dining design" fetchPriority="high"/><figcaption>FIG. 01 — LIVING & DINING / PROJECT VISUAL</figcaption></figure>
 <div className="hmr-facts"><div><p className="pp-kicker">LOCATION</p>{p.location}</div><div><p className="pp-kicker">SCOPE OF WORK</p>{p.scope}</div><div><p className="pp-kicker">DESIGN STUDIO</p>Zoe Casa</div></div>
 <section className="pp-block hmr-vision"><div><p className="pp-kicker">01 / THE VISION</p><h2>Warmth in every detail.</h2><p>{p.description}</p></div><figure><img src={p.images[3]} alt="Master bedroom design" loading="lazy"/><figcaption>PRIVATE RETREAT / PROJECT VISUAL</figcaption></figure></section>
 <section className="pp-block hmr-life"><p className="pp-kicker">02 / DESIGNED FOR LIFE</p><h2>Spaces to grow into.</h2><p>Rest, study and everyday rituals — imagined through the spaces we inhabit.</p><div className="hmr-pair">{p.life.map((m,i)=><figure key={m.label}><div className="hmr-life-image" tabIndex={0}><img src={m.image} alt={m.label+' — conceptual line-art illustration'} loading="lazy"/><span>IMAGINING EVERYDAY LIFE</span></div><figcaption>0{i+1} / {m.label} — CONCEPTUAL ILLUSTRATION</figcaption></figure>)}</div></section>
 <section className="pp-block hmr-making"><div className="hmr-time"><div><p className="pp-kicker">03 / THE MAKING</p><h2>From design to delivery.</h2><p>On-site coordination, installation and project supervision.</p></div><div><strong>07</strong><p className="pp-kicker">DAYS / PROJECT COMPLETION</p></div></div><ProjectSlider images={p.bts.map(m=>m.src)} title="HMR Apartment — site progress" monochrome/></section>
 <section className="pp-block pp-materials"><p className="pp-kicker">04 / THE DETAILS</p><h2>Nothing is accidental.</h2><div className="hmr-details">{p.materials.map(m=><figure key={m.name}><img src={m.image} alt={m.name} loading="lazy"/><figcaption>{m.name} / DETAIL CROP</figcaption></figure>)}</div></section>
 <section className="pp-block hmr-final"><p className="pp-kicker">05 / THE DESIGN PORTFOLIO</p><h2>The art of warm living.</h2><ProjectSlider images={p.images.slice(1)} title={p.title}/></section>
 <div className="pp-cta"><p className="pp-kicker">YOUR SPACE. YOUR STORY.</p><h2>Let's create yours.</h2><Link to="/#create">START YOUR PROJECT ↗</Link></div>
 <div className="pp-block pp-next"><p className="pp-kicker">NEXT PROJECT / {next.id}</p><Link to={`/projects/${next.slug}`}><h2>{next.title} ↗</h2></Link></div>
 </main><footer className="pp-header"><span>zoe casa.</span><span>SPACES WITH A SOUL.</span></footer></div>
}

function EmaarPage({p,next}) {
 return <div className="pp hmr emaar">
 <header className="pp-header"><Link className="pp-logo" to="/">zoe casa.</Link><Link to="/#explore">← ALL PROJECTS</Link></header>
 <main>
 <div className="pp-intro"><p className="pp-kicker">SELECTED WORK / 03 — RESIDENTIAL INTERIORS</p><h1>Emaar Apartment.</h1><p className="hmr-sub">The Art of Quiet Luxury.</p></div>
 <figure className="hmr-hero"><img src={p.images[0]} alt="Bedroom with integrated media wall and desk" fetchPriority="high"/><figcaption>FIG. 01 — PRIVATE RETREAT / DESIGN VISUAL</figcaption></figure>
 <div className="hmr-facts"><div><p className="pp-kicker">LOCATION</p>{p.location}</div><div><p className="pp-kicker">SCOPE OF WORK</p>{p.scope}</div><div><p className="pp-kicker">DESIGN STUDIO</p>Zoe Casa</div></div>
 <section className="pp-block hmr-vision"><div><p className="pp-kicker">01 / THE VISION</p><h2>Quiet luxury, considered living.</h2><p>{p.description}</p></div><figure><img src={p.images[1]} alt="Warm bedroom with layered lighting" loading="lazy"/><figcaption>PRIVATE RETREAT / DESIGN VISUAL</figcaption></figure></section>
 <section className="pp-block hmr-life"><p className="pp-kicker">02 / ROOM TO GROW</p><h2>Space for individuality.</h2><p>A shared bedroom balances restful tones with a dedicated study area, integrated storage and a playful hanging chair.</p><div className="hmr-pair">{p.life.map(m=><figure key={m.label}><div className="hmr-life-image"><img src={m.image} alt={m.label} loading="lazy"/></div><figcaption>{m.label} / DESIGN VISUAL</figcaption></figure>)}</div></section>
 <section className="pp-block hmr-vision"><figure><img src={p.workspace} alt="Integrated study desk and illuminated shelving" loading="lazy"/><figcaption>WORKSPACE / DESIGN VISUAL</figcaption></figure><div><p className="pp-kicker">03 / DESIGNED AROUND LIFE</p><h2>Function, beautifully integrated.</h2><p>Dedicated work surfaces, vertical storage and illuminated shelving bring everyday routines into the architectural composition.</p></div></section>
 <section className="pp-block pp-materials"><p className="pp-kicker">04 / THE DETAILS</p><h2>Beauty in the details.</h2><div className="hmr-details">{p.materials.map(m=><figure key={m.name}><img src={m.image} alt={m.name} loading="lazy"/><figcaption>{m.name} / DESIGN VISUAL</figcaption></figure>)}</div></section>
 <section className="pp-block hmr-final"><p className="pp-kicker">05 / THE DESIGN PORTFOLIO</p><h2>Inside the space.</h2><ProjectSlider images={p.images} title={p.title}/></section>
 <div className="pp-cta"><p className="pp-kicker">YOUR SPACE. YOUR STORY.</p><h2>Let's create yours.</h2><Link to="/#create">START YOUR PROJECT ↗</Link></div>
 <div className="pp-block pp-next"><p className="pp-kicker">NEXT PROJECT / {next.id}</p><Link to={`/projects/${next.slug}`}><h2>{next.title} ↗</h2></Link></div>
 </main><footer className="pp-header"><span>zoe casa.</span><span>SPACES WITH A SOUL.</span></footer></div>
}

function HussaynPage({p,next}) {
 const plan=useRef(null)
 return <div className="pp hmr hussayn">
 <header className="pp-header"><Link className="pp-logo" to="/">zoe casa.</Link><Link to="/#explore">← ALL PROJECTS</Link></header>
 <main><div className="pp-intro"><p className="pp-kicker">SELECTED WORK / 05 — RESIDENTIAL</p><h1>Hussayn Residence.</h1><p className="hmr-sub">From Blueprint to Reality.</p></div>
 <figure className="hmr-hero"><img src={p.images[0]} alt="Hussayn Residence lounge design" fetchPriority="high"/><figcaption>FIG. 01 / PROPOSED INTERIOR DESIGN</figcaption></figure>
 <div className="hmr-facts"><div><p className="pp-kicker">LOCATION</p>{p.location}</div><div><p className="pp-kicker">SCOPE OF WORK</p>{p.scope}</div><div><p className="pp-kicker">PROJECT STATUS</p>● {p.status}</div></div>
 <section className="pp-block hmr-vision"><div><p className="pp-kicker">01 / THE VISION</p><h2>A home, thoughtfully imagined.</h2><p>{p.description}</p></div><figure><img src={p.images[1]} alt="Proposed living room" loading="lazy"/><figcaption>DESIGN VISUALIZATION</figcaption></figure></section>
 <section className="pp-block hmr-vision"><div><p className="pp-kicker">02 / THE BLUEPRINT</p><h2>Every space begins with a plan.</h2><p>The floor plan brings together private bedrooms, shared living areas, kitchens and a double-height entrance.</p><button type="button" onClick={()=>plan.current?.showModal()}>VIEW FULL FLOOR PLAN ↗</button></div><figure><button type="button" style={{width:'100%',background:'transparent',border:0,cursor:'zoom-in'}} onClick={()=>plan.current?.showModal()}><img src={p.blueprint} alt="Original architectural floor plan" style={{objectFit:'contain',height:'auto'}} loading="lazy"/></button><figcaption>ORIGINAL FLOOR PLAN / CLICK TO ENLARGE</figcaption></figure></section>
 <dialog ref={plan} className="hmr-lightbox" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><div className="hmr-lightbox-inner"><div className="hmr-lightbox-top"><span>HUSSAYN RESIDENCE / FLOOR PLAN</span><button type="button" onClick={()=>plan.current?.close()} aria-label="Close floor plan">✕</button></div><img src={p.blueprint} alt="Full floor plan"/></div></dialog>
 <section className="pp-block hmr-life"><p className="pp-kicker">03 / SPATIAL DESIGN</p><h2>Form meets function.</h2><div className="hmr-pair">{[p.images[2],p.images[9]].map((src,i)=><figure key={src}><div className="hmr-life-image"><img src={src} alt={i?'Staircase design':'Dining design'} loading="lazy"/></div><figcaption>{i?'VERTICAL CIRCULATION':'SHARED LIVING'} / DESIGN VISUAL</figcaption></figure>)}</div></section>
 <section className="pp-block hmr-making"><p className="pp-kicker">04 / ON SITE — IN PROGRESS</p><h2>From paper to reality.</h2><p>Original site photographs document the ongoing execution and on-site coordination.</p><ProjectSlider images={p.bts.map(m=>m.src)} title="Hussayn Residence — site progress" monochrome/></section>
 <section className="pp-block hmr-final"><p className="pp-kicker">05 / DESIGN PORTFOLIO</p><h2>Inside the vision.</h2><p>Proposed interiors — not completed-space photography.</p><ProjectSlider images={p.images} title="Hussayn Residence — design visualizations"/></section>
 <div className="pp-cta"><p className="pp-kicker">YOUR SPACE. YOUR STORY.</p><h2>Let's create yours.</h2><Link to="/#create">START YOUR PROJECT ↗</Link></div><div className="pp-block pp-next"><p className="pp-kicker">NEXT PROJECT / {next.id}</p><Link to={`/projects/${next.slug}`}><h2>{next.title} ↗</h2></Link></div></main><footer className="pp-header"><span>zoe casa.</span><span>SPACES WITH A SOUL.</span></footer></div>
}

function ProjectSlider({images,title,monochrome=false}) {
 const [active,setActive]=useState(0)
 const [opened,setOpened]=useState(false)
 const [paused,setPaused]=useState(false)
 const dialog=useRef(null)
 const move=step=>setActive(i=>(i+step+images.length)%images.length)
 if(!images.length)return null
 return <div className={`hs-slider ${monochrome?'hs-mono':''} ${opened||paused?'hs-paused':''}`}>
 <div className="hs-toolbar"><span>EXPLORE / {images.length} VIEWS</span><button type="button" onClick={()=>setPaused(v=>!v)}>{paused?'PLAY':'PAUSE'}</button></div>
 <div className="hs-window"><div className="hs-track" style={{'--hs-duration':`${images.length*4}s`}}>
 {[0,1].map(copy=><div className="hs-set" key={copy} aria-hidden={copy===1?true:undefined}>{Array.from({length:Math.max(images.length, Math.ceil(6/images.length)*images.length)},(_,j)=>({src:images[j%images.length],i:j%images.length,j})).map(({src,i,j})=><button type="button" key={j} tabIndex={copy===1||j>=images.length?-1:0} aria-label={`View ${title} ${i+1}`} onClick={()=>{setActive(i);dialog.current?.showModal();setOpened(true)}}><img src={src} alt={`${title} — ${i+1}`} loading="lazy"/><span aria-hidden="true">↗</span></button>)}</div>)}
 </div></div>
 <dialog ref={dialog} className="hmr-lightbox" aria-label={`${title} image viewer`} onClose={()=>setOpened(false)} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}if(e.key==='ArrowRight'){e.preventDefault();move(1)}}}>
 <div className="hmr-lightbox-inner"><div className="hmr-lightbox-top"><span>{title} / {active+1} of {images.length}</span><button type="button" onClick={()=>dialog.current?.close()} aria-label="Close image viewer">✕</button></div><img src={images[active]} alt={`${title} — view ${active+1}`}/><div className="hmr-lightbox-nav"><button type="button" onClick={()=>move(-1)}>← Previous</button><button type="button" onClick={()=>move(1)}>Next →</button></div></div></dialog>
 </div>
}

function AAPage({p,next}) {
 const asset=n=>`${import.meta.env.BASE_URL}assets/projects/aa-residencia-office/${n}`
 const designs=Array.from({length:16},(_,i)=>asset(`design-${String(i+1).padStart(2,'0')}.webp`))
 const site=Array.from({length:7},(_,i)=>asset(`site-${i+1}.webp`))
 const materials=Array.from({length:3},(_,i)=>asset(`material-${i+1}.webp`))
 return <div className="pp hmr aa-office"><header className="pp-header"><Link className="pp-logo" to="/">zoe casa.</Link><Link to="/#explore">← ALL PROJECTS</Link></header><main>
 <div className="pp-intro"><p className="pp-kicker">SELECTED WORK / 01 — CORPORATE INTERIORS</p><h1>{p.title}.</h1><p className="hmr-sub">From Vision to Execution.</p></div>
 <figure className="hmr-hero"><img src={asset('hero.webp')} alt="Proposed AA Residencia office reception" fetchPriority="high"/><figcaption>FIG. 01 / PROPOSED OFFICE INTERIOR</figcaption></figure>
 <div className="hmr-facts"><div><p className="pp-kicker">LOCATION</p>Karachi, Pakistan</div><div><p className="pp-kicker">SCOPE OF WORK</p>Consultancy, Design &amp; Supervision</div><div><p className="pp-kicker">PROJECT STATUS</p>● In Progress</div></div>
 <section className="pp-block hmr-vision"><div><p className="pp-kicker">01 / THE DESIGN VISION</p><h2>A considered workplace.</h2><p>Layered lighting, warm timber tones and architectural detailing shape the proposed reception, meeting spaces and executive interiors.</p></div><figure><img src={designs[8]} alt="Proposed executive office" loading="lazy"/><figcaption>EXECUTIVE OFFICE / DESIGN VISUAL</figcaption></figure></section>
 <section className="pp-block hmr-life"><p className="pp-kicker">02 / MATERIAL EXPLORATION</p><h2>Every finish begins with a choice.</h2><p>Original photographs from material selection and finish review.</p><ProjectSlider images={materials} title="AA Residencia — material selection"/></section>
 <section className="pp-block hmr-making"><p className="pp-kicker">03 / BEHIND THE BUILD</p><h2>Design, taking shape.</h2><p>On-site coordination and supervision, documented during ongoing work.</p><ProjectSlider images={site} title="AA Residencia — site progress" monochrome/></section>
 <section className="pp-block hmr-final"><p className="pp-kicker">04 / DESIGN PORTFOLIO</p><h2>Inside the vision.</h2><p>Proposed interiors — design visualizations, not completed-space photographs.</p><ProjectSlider images={designs} title="AA Residencia — design visualizations"/></section>
 <section className="pp-block"><p className="pp-kicker">05 / MOTION &amp; SPACE</p><h2>Explore the project in motion.</h2><video controls playsInline preload="none" poster={asset('hero.webp')} src={asset('motion.mp4')} style={{width:'100%',maxHeight:'75vh',background:'#222'}}/></section>
 <div className="pp-cta"><p className="pp-kicker">YOUR SPACE. YOUR STORY.</p><h2>Let's create yours.</h2><Link to="/#create">START YOUR PROJECT ↗</Link></div><div className="pp-block pp-next"><p className="pp-kicker">NEXT PROJECT / {next.id}</p><Link to={`/projects/${next.slug}`}><h2>{next.title} ↗</h2></Link></div></main><footer className="pp-header"><span>zoe casa.</span><span>SPACES WITH A SOUL.</span></footer></div>
}
