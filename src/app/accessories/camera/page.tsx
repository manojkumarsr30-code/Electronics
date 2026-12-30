import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Camera accessories" text="Made to go with your Camera." items={all.filter(p=>p.accessory&&p.category==="camera")}/>}
