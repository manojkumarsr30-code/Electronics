import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="headphones")!;return <BrandCollection category="headphones" title="Headphones" description={category.description}/>}
