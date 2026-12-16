import { useState, useEffect, useRef } from 'react'
import media from './btsMedia'
import '../styles/bts.css'
const url = path => import.meta.env.BASE_URL + path
const filters = ['All','On Site','Materials','Studio','Motion']
export default function BTSPage(){
 const [filter,setFilter]=useState('All')
 const [active,setActive]=useState(null)
 const dialog=useRef(null)
 const visible=media.filter(m=>filter==='All'||m.category===filter)
 useEffect(()=>{if(active!==null&&!dialog.current.open)dialog.current.showModal();else if(active===null&&dialog.current.open)dialog.current.close()},[active])
 return <main className="zc-bts">
 <header className="bts-intro"><p>ZOE CASA / THE PROCESS</p><h1>Behind the<br/><i>Design.</i></h1><p>Every space begins long before the final photograph. A closer look at the people, decisions and details that bring our spaces to life.</p></header>
 <nav className="bts-filters" aria-label="Gallery filters">{filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</nav>
 <div className="bts-grid">{visible.map((m,i)=><button className={'bts-tile bts-size-'+i%5} key={m.path} onClick={()=>setActive(m)} aria-label={'Open '+m.category+' '+(i+1)}><img loading="lazy" src={url(m.poster||m.path)} alt={m.category}/>{m.type==='video'&&<span className="bts-play">▶</span>}<span className="bts-label">{m.category} / {String(i+1).padStart(2,'0')}</span></button>)}</div>
 <dialog className="bts-dialog" ref={dialog} onClose={()=>setActive(null)} onClick={e=>{if(e.target===e.currentTarget)setActive(null)}}><button className="bts-close" onClick={()=>setActive(null)} aria-label="Close">×</button>{active&&(active.type==='video'?<video key={active.path} src={url(active.path)} controls autoPlay playsInline/>:<img src={url(active.path)} alt={active.category}/>)}</dialog>
 </main>
}
