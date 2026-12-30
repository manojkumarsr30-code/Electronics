import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Laptop accessories" text="Made to go with your Laptop." items={all.filter(p=>p.accessory&&p.category==="laptop")}/>}
