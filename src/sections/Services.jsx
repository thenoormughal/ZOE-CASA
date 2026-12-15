import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import '../styles/services.css';
const services = [
 ['Consultation','Design Consultancy','It begins with you.','Understanding your vision, lifestyle and requirements to shape a clear design direction.','consultation','Conceptual design discussion'],
 ['Concept','Design Consultancy','Ideas take shape.','Translating your aspirations into a distinct architectural vision.','concept','Conceptual architectural model'],
 ['Planning','Interior Architecture','Every detail has a purpose.','Creating functional layouts that respond to the way you live and work.','planning','Illustrative floor plan'],
 ['Design','Interior Architecture','Beyond the visible.','Developing spatial character, lighting, finishes and architectural details into a cohesive experience.','design','Conceptual interior architecture'],
 ['Execution','Construction & Project Management','Thought becomes reality.','Bringing the design to life through coordinated construction and site execution.','execution','Safia Saleem — on site'],
 ['Delivery','Turnkey Solutions','A space with a soul.','Bringing every element together into a thoughtfully completed space.','delivery','Conceptual finished interior'],
];
const num = n => String(n).padStart(2,'0');
export default function Services(){
 const [active,setActive]=useState(0); const start=useRef(null); const item=services[active];
 const move=d=>setActive(i=>(i+d+services.length)%services.length);
 return <section className="zc-services" id="services" aria-labelledby="services-heading">
 <div className="zc-services-meta"><span>02 / OUR EXPERTISE</span><span>FROM THOUGHT TO SPACE</span></div>
 <h2 id="services-heading">Services.</h2>
 <div className="zc-services-stage" onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{if(start.current===null)return;const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>55)move(dx<0?1:-1);start.current=null;}}>
 <figure key={item[4]} className="zc-services-reveal"><img src={`${import.meta.env.BASE_URL}assets/services/${item[4]}.webp`} alt={item[5]} loading="lazy" decoding="async"/><figcaption>FIG. {num(active+1)} — {item[0]}{active!==4 ? " — Conceptual visual" : " — Safia Saleem on site"}</figcaption></figure>
 <div key={active} className="zc-services-copy zc-services-reveal" aria-live="polite"><span className="zc-services-number" aria-hidden="true">{num(active+1)}</span><p className="zc-services-label">{item[1]}</p><h3>{item[2]}</h3><p className="zc-services-description">{item[3]}</p></div>
 </div>
 <div className="zc-services-tabs" aria-label="Choose a service">{services.map((s,i)=><button type="button" key={s[0]} aria-pressed={active===i} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(i)}} onClick={()=>setActive(i)}><span>{num(i+1)}</span>{s[0]}</button>)}</div>
 <div className="zc-services-controls"><span>{num(active+1)} / {num(services.length)}</span><div><button type="button" aria-label="Previous service" onClick={()=>move(-1)}><ArrowLeft size={18}/></button><button type="button" aria-label="Next service" onClick={()=>move(1)}><ArrowRight size={18}/></button></div></div>
 <div className="zc-services-meta zc-services-end"><span>THOUGHTFUL DESIGN. PURPOSEFUL EXECUTION.</span><span>SPACES WITH A SOUL.</span></div>
 </section>
}
