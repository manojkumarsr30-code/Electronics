"use client";

import {useState} from "react";
import {useSearchParams} from "next/navigation";
import Link from "next/link";
import {motion} from "motion/react";
import {all} from "@/lib";
import {categoryBrands} from "@/data/categories";
import Listing from "./Listing";
import {Crumbs} from "@/components/ui";

export default function BrandCollection({category,title,description}:{category:string;title:string;description:string}) {
  const params=useSearchParams();
  const selected=params.get("brand")||"";
  const brands=categoryBrands[category]??[];
  const categoryProducts=all.filter(p=>!p.accessory&&p.category===category);
  const availableBrands=brands.filter(b=>categoryProducts.some(p=>p.brand===b.name));
  const validBrand=availableBrands.find(b=>b.name===selected);

  if(validBrand) {
    const brandProducts=categoryProducts.filter(p=>p.brand===validBrand.name);
    return <Listing
      title={`${title} - ${validBrand.name}`}
      text={`${validBrand.name} ${title.toLowerCase()} collection. ${brandProducts.length} products available.`}
      items={brandProducts}
      related={all.filter(p=>p.accessory&&p.category===category).slice(0,4)}
      crumb={`${title} / ${validBrand.name}`}
    />;
  }

  return <main className="wrap py-8">
    <Crumbs items={[[title]]}/>
    <motion.header initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mb-6 rounded-3xl bg-gradient-to-r from-[#061a4f] to-blue p-8 text-white">
      <h1>{title}</h1><p>{description}</p>
    </motion.header>
    <div className="mb-4 flex items-center justify-between">
      <h2>Choose a brand</h2>
      <span className="text-sm text-muted">{availableBrands.length} brands</span>
    </div>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {availableBrands.map((brand,index)=>{
        const count=categoryProducts.filter(p=>p.available&&p.brand===brand.name).length;
        return <motion.div key={`${category}-${brand.name}`} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:index*.04}}>
          <Link href={`/category/${category}?brand=${encodeURIComponent(brand.name)}`} className="box group flex min-h-44 flex-col items-center justify-center gap-4 text-center transition hover:-translate-y-1 hover:border-blue">
            <BrandLogo brand={brand.name} logo={brand.logo}/>
            <div><h3 className="font-bold">{brand.name}</h3><p className="mt-1 text-sm text-muted">{count} available {count===1?"product":"products"}</p></div>
          </Link>
        </motion.div>
      })}
    </div>
  </main>;
}

function BrandLogo({brand,logo}:{brand:string;logo:string}) {
  const [failed,setFailed]=useState(false);
  return <div className="grid h-20 w-full place-items-center rounded-xl bg-white px-4">
    {failed?<span className="text-xl font-extrabold text-[#061a4f]">{brand}</span>:<img src={logo} alt={`${brand} logo`} className="max-h-14 max-w-36 object-contain" onError={()=>setFailed(true)} loading="lazy"/>}
  </div>;
}
