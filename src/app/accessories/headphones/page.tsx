import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Headphones accessories" text="Made to go with your Headphones." items={all.filter(p=>p.accessory&&p.category==="headphones")}/>}
