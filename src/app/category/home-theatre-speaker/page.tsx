import BrandCollection from "@/components/product/BrandCollection";import {categories} from "@/data/categories";
export default function Page(){const category=categories.find(c=>c.slug==="home-theatre-speaker")!;return <BrandCollection category="home-theatre-speaker" title="Home Theatre & Speaker" description={category.description}/>}
