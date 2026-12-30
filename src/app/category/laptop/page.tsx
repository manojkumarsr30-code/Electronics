import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="laptop")!;return <BrandCollection category="laptop" title="Laptop" description={category.description}/>}
