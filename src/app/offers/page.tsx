import Listing from "@/components/product/Listing";import {all} from "@/lib";
export default function Page(){return <Listing title="Offers" text="Discounts of 20% or more." items={all.filter(p=>p.discount>=20)}/>}
