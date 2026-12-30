import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Computer accessories" text="Made to go with your Computer." items={all.filter(p=>p.accessory&&p.category==="computer")}/>}
