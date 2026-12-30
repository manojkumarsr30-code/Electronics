import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Home Theatre & Speaker accessories" text="Made to go with your Home Theatre & Speaker." items={all.filter(p=>p.accessory&&p.category==="home-theatre-speaker")}/>}
