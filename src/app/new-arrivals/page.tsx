import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="New arrivals" text="The latest additions." items={all.filter(p=>p.isNew)}/>}
