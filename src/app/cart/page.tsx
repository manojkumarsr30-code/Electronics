"use client";
import Link from "next/link";import {useCart} from "@/hooks";import CartLines,{Summary} from "@/components/cart/CartLines";import {Empty,Page} from "@/components/ui";
export default function Cart(){const {count}=useCart();return <Page title="Shopping cart">{count?<div className="grid gap-6 lg:grid-cols-[2fr_1fr]"><div><CartLines/></div><div><Summary/><Link className="btn mt-3 w-full" href="/checkout">Checkout</Link></div></div>:<Empty title="Your cart is empty"/>}</Page>}
