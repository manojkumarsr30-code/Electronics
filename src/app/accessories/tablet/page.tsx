import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Tablet accessories" text="Made to go with your Tablet." items={all.filter(p=>p.accessory&&p.category==="tablet")}/>}
