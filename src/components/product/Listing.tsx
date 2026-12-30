"use client";
import {useEffect,useState} from "react";import {AnimatePresence,motion} from "motion/react";import {SlidersHorizontal} from "lucide-react";
import {useRouter,useSearchParams} from "next/navigation";
import type {Product} from "@/types";import {inr,catName} from "@/lib";import {Grid} from "./Card";import {Crumbs} from "@/components/ui";
const init={cat:"",brand:"",min:0,max:0,rating:0,stock:false,off:0,model:""};
export default function Listing({title,text,items,related,crumb}:{title:string;text:string;items:Product[];related?:Product[];crumb?:string}){
const router=useRouter(),params=useSearchParams();
const [f,setF]=useState(()=>({
 cat:params.get("category")??"",brand:params.get("brand")??"",min:+(params.get("min")??0),max:+(params.get("max")??0),rating:+(params.get("rating")??0),stock:params.get("availability")==="in-stock",off:+(params.get("discount")??0),model:params.get("model")??"",
}));
const [sort,setSort]=useState(params.get("sort")??"pop"),[n,setN]=useState(8),[open,setOpen]=useState(false),[urlReady,setUrlReady]=useState(false);
useEffect(()=>{
 setF({cat:params.get("category")??"",brand:params.get("brand")??"",min:+(params.get("min")??0),max:+(params.get("max")??0),rating:+(params.get("rating")??0),stock:params.get("availability")==="in-stock",off:+(params.get("discount")??0),model:params.get("model")??""});
 setSort(params.get("sort")??"pop");
 setUrlReady(true);
},[params]);
useEffect(()=>{
 if(!params||!urlReady)return;
 const next=new URLSearchParams();
 if(f.cat)next.set("category",f.cat);if(f.brand)next.set("brand",f.brand);if(f.min)next.set("min",String(f.min));if(f.max)next.set("max",String(f.max));if(f.rating)next.set("rating",String(f.rating));if(f.stock)next.set("availability","in-stock");if(f.off)next.set("discount",String(f.off));if(f.model)next.set("model",f.model);if(sort&&sort!=="pop")next.set("sort",sort);
 const query=next.toString(),current=params.toString();
 if(query!==current)router.replace(query?`?${query}`:"?",{scroll:false});
},[f,sort,router,params,urlReady]);
const up=(v:Partial<typeof init>)=>{setF({...f,...v});setN(8)};
const list=items.filter(p=>(!f.cat||p.category===f.cat)&&(!f.brand||p.brand===f.brand)&&(!f.model||p.name.toLowerCase().includes(f.model.toLowerCase())||p.modelNumber.toLowerCase().includes(f.model.toLowerCase()))&&(!f.min||p.price>=f.min)&&(!f.max||p.price<=f.max)&&p.rating>=f.rating&&(!f.stock||p.available)&&p.discount>=f.off)
.sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:sort==="new"?+b.isNew-+a.isNew:sort==="top"?b.rating-a.rating:b.reviews-a.reviews);
const sel=(label:string,value:string|number,on:(v:string)=>void,opts:[string|number,string][])=><select aria-label={label} className="input !w-auto max-w-full" value={value} onChange={e=>on(e.target.value)}>{opts.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>;
const cats=[...new Set(items.map(p=>p.category))];
return <main className="wrap py-8"><Crumbs items={[[crumb??title]]}/>
<motion.header initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mb-6 rounded-3xl bg-gradient-to-r from-[#061a4f] to-blue p-8 text-white"><h1>{title}</h1><p>{text}</p></motion.header>
<div className="mb-4 flex flex-wrap items-center justify-between gap-3"><span>{list.length} products</span><div className="flex flex-wrap gap-2"><button className="ghost" aria-expanded={open} onClick={()=>setOpen(!open)}><SlidersHorizontal size={18}/>Filters</button>{sel("Sort",sort,setSort,[["pop","Popularity"],["low","Price low to high"],["high","Price high to low"],["new","Newest"],["top","Top rated"]])}</div></div>
<AnimatePresence>{open&&<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><div className="box mb-4 flex flex-wrap gap-3">
{cats.length>1&&sel("Category",f.cat,v=>up({cat:v}),[["","All categories"],...cats.map(c=>[c,catName(c)] as [string,string])])}
<div className="flex flex-wrap gap-2" aria-label="Brand filters">{[...new Set(items.map(p=>p.brand))].map(b=>{
 const count=items.filter(p=>(!f.cat||p.category===f.cat)&&p.brand===b).length;
 return <button key={b} className={`ghost ${f.brand===b?"!border-blue !text-blue":""}`} onClick={()=>up({brand:f.brand===b?"":b})}>{b} ({count})</button>
})}</div>
<input className="input !w-auto" aria-label="Model or model number" placeholder="Model or model number" value={f.model} onChange={e=>up({model:e.target.value})}/>
<input className="input !w-36" type="number" min="0" aria-label="Minimum price" placeholder="Min ₹" value={f.min||""} onChange={e=>up({min:+e.target.value||0})}/>
<input className="input !w-36" type="number" min="0" aria-label="Maximum price" placeholder="Max ₹" value={f.max||""} onChange={e=>up({max:+e.target.value||0})}/>
{sel("Rating",f.rating,v=>up({rating:+v}),[[0,"Any rating"],[4,"4★ and up"],[4.5,"4.5★ and up"]])}
{sel("Discount",f.off,v=>up({off:+v}),[[0,"Any discount"],[15,"15% or more"],[25,"25% or more"]])}
<label className="flex items-center gap-2"><input type="checkbox" checked={f.stock} onChange={e=>up({stock:e.target.checked})}/>In stock only</label><button className="ghost" onClick={()=>up(init)}>Clear filters</button></div></motion.div>}</AnimatePresence>
{list.length?<Grid list={list.slice(0,n)}/>:<p className="box">No products match. Clear a filter to see more.</p>}
{n<list.length&&<button className="btn mx-auto mt-6 flex" onClick={()=>setN(n+8)}>Load more</button>}
{!!related?.length&&<section className="mt-12"><h2 className="mb-4">Related accessories</h2><Grid list={related}/></section>}</main>}
