import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="tablet")!;return <BrandCollection category="tablet" title="Tablet" description={category.description}/>}
