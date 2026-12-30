"use client";
import {useEffect,useState} from "react";import {motion} from "motion/react";import {CircleCheck} from "lucide-react";import {inr} from "@/lib";import {Empty,Page} from "@/components/ui";
export default function Done(){const [o,set]=useState<{ref:string;total:number}|null>(null);useEffect(()=>{try{set(JSON.parse(sessionStorage.getItem("vk-order")||"null"))}catch{}},[]);
return <Page title="Order confirmation">{o?<motion.div initial={{scale:.9}} animate={{scale:1}} className="box grid justify-items-center gap-3 py-12 text-center"><CircleCheck size={64} className="text-blue"/><h2>Order prepared</h2><p>Reference: <b>{o.ref}</b></p><p>Total: {inr(o.total)}</p><p>Nothing will be charged or shipped.</p></motion.div>:<Empty title="No order has been prepared"/>}</Page>}
