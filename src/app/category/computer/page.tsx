import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="computer")!;return <BrandCollection category="computer" title="Computer" description={category.description}/>}
