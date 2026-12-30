import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Mobile accessories" text="Made to go with your Mobile." items={all.filter(p=>p.accessory&&p.category==="mobile")}/>}
