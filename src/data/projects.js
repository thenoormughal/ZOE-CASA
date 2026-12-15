export const projects = [
 ['01','AA Residencia Office','aa-residencia-office'],
 ['02','FuNation with ESAC Chinese Architect','funation-esac'],
 ['03','Emaar Apartment','emaar-apartment'],
 ['04','HMR Apartment','hmr-apartment'],
 ['05','Hussayn Residence','hussayn-residence'],
 ['06','Office Mussa Market','office-mussa-market'],
].map(([id,title,slug])=>({id,title,slug,images:[],description:'',location:'',scope:'',area:'',year:'',materials:[],beforeAfter:null,bts:[]}))

const asset = name => `${import.meta.env.BASE_URL}assets/projects/hmr-apartment/${name}.webp`
Object.assign(projects.find(p => p.slug === 'hmr-apartment'), {
 location: 'HMR Waterfront, Karachi', scope: 'Interior Design & Project Supervision', duration: '7 days',
 description: 'Warm timber tones, layered lighting and a restrained neutral palette create a sense of belonging. Shared living areas balance visual harmony with everyday functionality, while private rooms offer a quieter retreat.',
 images: ['hero','living-front','living-side','master','twin','study','media'].map(asset),
 materials: [['detail-light','Layered light'],['detail-joinery','Geometric joinery'],['detail-form','Furniture and form']].map(([name,label])=>({image:asset(name),name:label})),
 bts: ['site-1','site-2','site-3','site-4'].map((name,i)=>({type:'image',src:asset(name),alt:['Furniture placement','Site coordination','On-site supervision','Installation in progress'][i]})),
 life: [['twin-life','Room to grow'],['study-life','Room to discover']].map(([name,label])=>({image:asset(name),label}))
})
