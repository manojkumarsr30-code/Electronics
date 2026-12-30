import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="pendrive")!;return <BrandCollection category="pendrive" title="Pendrive" description={category.description}/>}
