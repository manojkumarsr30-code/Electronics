"use client";
import Link from "next/link";import {motion} from "motion/react";import {Heart,Star,Eye,Scale} from "lucide-react";
import type {Product} from "@/types";import {inr} from "@/lib";import {useStore} from "@/lib/store";import {Photo} from "@/components/ui";
export const Price=({p}:{p:Product})=><p className="flex flex-wrap items-baseline gap-2"><b className="text-lg">{inr(p.price)}</b><s className="text-sm text-muted">{inr(p.originalPrice)}</s><span className="text-sm font-bold text-blue">{p.discount}% off</span></p>;
export default function Card({p}:{p:Product}){const s=useStore(),w=s.wish.includes(p.id);
return <motion.article initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} whileHover={{y:-5}} className="box group flex min-w-0 flex-col gap-2 !p-3">
<div className="relative"><Link href={`/product/${p.slug}`}><Photo src={p.image} alt={p.name}/></Link>
<motion.button whileTap={{scale:1.5}} aria-label="Toggle wishlist" aria-pressed={w} onClick={()=>s.toggleWish(p.id)} className="absolute right-2 top-2 grid size-11 place-items-center rounded-full bg-card shadow"><Heart size={18} className={w?"fill-blue text-blue":""}/></motion.button></div>
<small className="text-muted">{p.brand}</small><Link href={`/product/${p.slug}`} className="font-bold leading-snug">{p.name}</Link>
<span className="flex items-center gap-1 text-sm"><Star size={14} className="fill-amber-400 text-amber-400"/>{p.rating} ({p.reviews})</span><Price p={p}/>
<div className="mt-auto flex flex-wrap gap-1"><button className="btn flex-1 !px-2" disabled={!p.available} onClick={()=>s.add(p.id)}>{p.available?"Add to cart":"Sold out"}</button><button className="ghost !px-2" aria-label="Quick view" onClick={()=>s.setQuick(p.id)}><Eye size={18}/></button><button className="ghost !px-2" aria-label="Compare" onClick={()=>s.toggleCompare(p.id)}><Scale size={18}/></button></div>
</motion.article>}
export const Grid=({list}:{list:Product[]})=><div className="grid-p">{list.map(p=><Card key={p.id} p={p}/>)}</div>;
