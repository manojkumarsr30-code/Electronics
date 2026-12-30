"use client";
import {createContext,useContext,useEffect,useState,ReactNode} from "react";
import {byId} from ".";
type S={cart:Record<string,number>;wish:string[];recent:string[];compare:string[];searches:string[];dark:boolean};
const empty:S={cart:{},wish:[],recent:[],compare:[],searches:[],dark:false};
function useValue(){
const [s,set]=useState<S>(empty),[ready,setReady]=useState(false),[toast,setToast]=useState(""),[drawer,setDrawer]=useState(false),[quick,setQuick]=useState<string|null>(null);
useEffect(()=>{try{
 const raw=localStorage.getItem("vk-v2")||localStorage.getItem("vk")||"{}";
 const v=JSON.parse(raw)||{};
 const cartRaw=v.cart&&typeof v.cart==="object"?v.cart:{};
 const cart:Record<string,number>={}
 Object.entries(cartRaw).forEach(([key,value])=>{
  if(typeof value!=="number"||value<1)return;
  const product=byId(key);
  if(product){cart[`${product.id}:${product.variants[0]?.id??"base"}`]=Math.min(value,10)}
  else if(key.includes(":")){
   const pid=key.split(":")[0];
   if(byId(pid))cart[key]=Math.min(value,10);
  }
 });
 set({...empty,...v,cart,
  wish:Array.isArray(v.wish)?v.wish.filter((id:unknown)=>typeof id==="string"&&!!byId(id)):[],
  recent:Array.isArray(v.recent)?v.recent.filter((id:unknown)=>typeof id==="string"&&!!byId(id)):[],
  compare:Array.isArray(v.compare)?v.compare.filter((id:unknown)=>typeof id==="string"&&!!byId(id)):[],
  searches:Array.isArray(v.searches)?v.searches:[]
 })
}catch{}setReady(true)},[]);
useEffect(()=>{if(!ready)return;try{localStorage.setItem("vk-v2",JSON.stringify(s));localStorage.setItem("vk",JSON.stringify(s))}catch{}document.documentElement.classList.toggle("dark",s.dark)},[s,ready]);
useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(""),2200);return()=>clearTimeout(t)},[toast]);
const setQty=(cartKey:string,q:number)=>set(p=>{const cart={...p.cart};if(q<1)delete cart[cartKey];else {const [pid,vid]=cartKey.split(":");const product=byId(pid);const variant=product?.variants.find(v=>v.id===vid);if(!variant||q>variant.stock)return p;cart[cartKey]=q}return{...p,cart}});
const add=(id:string,q=1,variantId?:string)=>{const product=byId(id);const variant=product?.variants.find(v=>v.id===variantId)||product?.variants[0];if(!product||!variant?.available||variant.stock<1)return setToast("This item or variant is out of stock");const key=`${id}:${variant.id}`;set(p=>({...p,cart:{...p.cart,[key]:Math.min((p.cart[key]||0)+q,variant.stock,10)}}));setToast("Added to cart")};
const toggleWish=(id:string)=>{setToast(s.wish.includes(id)?"Removed from wishlist":"Added to wishlist");set(p=>({...p,wish:p.wish.includes(id)?p.wish.filter(x=>x!==id):[...p.wish,id]}))};
const toggleCompare=(id:string)=>{const product=byId(id);const existing=s.compare.map(byId).filter(Boolean);if(!s.compare.includes(id)&&s.compare.length>=4)return setToast("Compare up to 4 items");if(product&&!s.compare.includes(id)&&existing.length&&existing.some(p=>p?.category!==product.category))return setToast("Compare products from one category");setToast(s.compare.includes(id)?"Removed from compare":"Added to compare");set(p=>({...p,compare:p.compare.includes(id)?p.compare.filter(x=>x!==id):[...p.compare,id]}))};
const view=(id:string)=>set(p=>({...p,recent:[id,...p.recent.filter(x=>x!==id)].slice(0,8)}));
const clearRecent=()=>set(p=>({...p,recent:[]}));
const remember=(q:string)=>{if(q.trim())set(p=>({...p,searches:[q,...p.searches.filter(x=>x!==q)].slice(0,5)}))};
const items=Object.entries(s.cart).flatMap(([key,q])=>{const [id,variantId]=key.split(":");const p=byId(id);const variant=p?.variants.find(v=>v.id===variantId)||p?.variants[0];return p&&variant?[{p,q,variant,key}]:[]});
const subtotal=items.reduce((a,i)=>a+(i.variant.price??i.p.price)*i.q,0),delivery=!subtotal||subtotal>=999?0:79;
return{...s,ready,items,subtotal,delivery,total:subtotal+delivery,count:items.reduce((a,i)=>a+i.q,0),setQty,add,toggleWish,toggleCompare,view,clearRecent,remember,clear:()=>set(p=>({...p,cart:{}})),toggleDark:()=>set(p=>({...p,dark:!p.dark})),toast,setToast,drawer,setDrawer,quick,setQuick}}
const Ctx=createContext<ReturnType<typeof useValue>|null>(null);
export function Provider({children}:{children:ReactNode}){return <Ctx.Provider value={useValue()}>{children}</Ctx.Provider>}
export const useStore=()=>useContext(Ctx)!;
