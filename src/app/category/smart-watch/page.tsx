import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="smart-watch")!;return <BrandCollection category="smart-watch" title="Smart Watch" description={category.description}/>}
