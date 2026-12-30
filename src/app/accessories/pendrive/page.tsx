import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Pendrive accessories" text="Made to go with your Pendrive." items={all.filter(p=>p.accessory&&p.category==="pendrive")}/>}
