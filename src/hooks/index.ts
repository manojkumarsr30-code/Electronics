"use client";
import {useStore} from "@/lib/store";
export const useCart=()=>{const s=useStore();return{items:s.items,add:s.add,setQty:s.setQty,subtotal:s.subtotal,delivery:s.delivery,total:s.total,count:s.count,clear:s.clear}};
export const useWishlist=()=>{const s=useStore();return{wish:s.wish,toggle:s.toggleWish}};
export const useRecentlyViewed=()=>{const s=useStore();return{recent:s.recent,view:s.view}};
export const useCompare=()=>{const s=useStore();return{compare:s.compare,toggle:s.toggleCompare}};
