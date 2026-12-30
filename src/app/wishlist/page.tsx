"use client";
import {byId} from "@/lib";import {useStore} from "@/lib/store";import {Empty,Page} from "@/components/ui";import Card from "@/components/product/Card";
export default function Wishlist(){const s=useStore(),l=s.wish.flatMap(i=>byId(i)??[]);
return <Page title="Wishlist">{l.length?<div className="grid-p">{l.map(p=><div key={p.id} className="grid gap-2"><Card p={p}/><button className="ghost" disabled={!p.available} onClick={()=>{s.add(p.id);s.toggleWish(p.id)}}>Move to cart</button></div>)}</div>:<Empty title="Your wishlist is empty"/>}</Page>}
