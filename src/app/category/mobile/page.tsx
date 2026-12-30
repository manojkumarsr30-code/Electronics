import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="mobile")!;return <BrandCollection category="mobile" title="Mobile" description={category.description}/>}
