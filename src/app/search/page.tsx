"use client";
import {Suspense} from "react";import {useSearchParams} from "next/navigation";import {search} from "@/lib";import Listing from "@/components/product/Listing";import {Empty} from "@/components/ui";
function Results(){const q=useSearchParams().get("q")??"",r=search(q);return r.length?<Listing key={q} title={q?`Results for “${q}”`:"Search"} crumb="Search" text="Use the search box above to refine." items={r}/>:<main className="wrap"><Empty title={`No results for “${q}”`}/></main>}
export default function Page(){return <Suspense><Results/></Suspense>}
