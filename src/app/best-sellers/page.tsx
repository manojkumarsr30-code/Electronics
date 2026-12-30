import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Best sellers" text="Popular picks." items={all.filter(p=>p.bestSeller)}/>}
