import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Accessories" text="Filter by product category." items={all.filter(p=>p.accessory)}/>}
