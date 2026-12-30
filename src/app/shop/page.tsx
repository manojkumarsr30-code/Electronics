import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Shop all" text="Every product and accessory." items={all.filter(p=>!!p)}/>}
