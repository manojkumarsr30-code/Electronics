import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Smart Watch accessories" text="Made to go with your Smart Watch." items={all.filter(p=>p.accessory&&p.category==="smart-watch")}/>}
