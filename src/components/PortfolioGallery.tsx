"use client";
import {useEffect,useState} from "react";
type Item={id:string;title:string;category:string;media_url:string;media_type:string};
const initial:Item[]=[
 {id:"local-1",title:"A moment, held forever",category:"Wedding",media_url:"/wedding-01.jpg",media_type:"image"},
 {id:"local-2",title:"The quiet in-between",category:"Wedding",media_url:"/wedding-02.jpg",media_type:"image"},
 {id:"local-3",title:"A story in every glance",category:"Wedding",media_url:"/wedding-03.jpg",media_type:"image"},
 {id:"local-4",title:"Together, always",category:"Wedding",media_url:"/wedding-04.jpg",media_type:"image"}
];
export default function PortfolioGallery(){const [items,setItems]=useState(initial);const [active,setActive]=useState<Item|null>(null);
 useEffect(()=>{fetch("/api/portfolio").then(r=>r.json()).then(j=>{if(j.items?.length)setItems([...j.items,...initial]);}).catch(()=>{});},[]);
 return <><div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mt-12">{items.map((x)=><button key={x.id} onClick={()=>setActive(x)} className="group text-left"><div className="aspect-[4/5] overflow-hidden bg-[#e8dfd2]"><img src={x.media_url} alt={x.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/></div><p className="eyebrow text-[#9b8054] mt-3">{x.category}</p><p className="serif text-xl mt-1">{x.title}</p></button>)}</div>{active&&<div role="dialog" aria-modal="true" onClick={()=>setActive(null)} className="fixed inset-0 z-[80] bg-black/95 p-5 md:p-10 flex items-center justify-center"><button onClick={()=>setActive(null)} className="absolute top-5 right-6 text-white text-3xl" aria-label="Close preview">×</button><img src={active.media_url} alt={active.title} className="max-w-full max-h-[86vh] object-contain"/><p className="absolute bottom-4 text-white/80 text-sm">{active.title}</p></div>}</>;
}
