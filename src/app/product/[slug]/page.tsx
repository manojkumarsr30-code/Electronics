import {notFound} from "next/navigation";import {all,byId} from "@/lib";import Detail from "@/components/product/Detail";
export const generateStaticParams=()=>all.map(p=>({slug:p.slug}));
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=byId(slug);return {title:p?`${p.name} | Voltkart`:"Product not found | Voltkart",description:p?.description??"This Voltkart product could not be found."}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!byId(slug))notFound();return <Detail key={slug} id={slug}/>}
