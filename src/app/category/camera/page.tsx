import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="camera")!;return <BrandCollection category="camera" title="Camera" description={category.description}/>}
