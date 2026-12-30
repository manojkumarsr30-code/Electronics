import {mainProducts} from "@/data/products";
import {accessories} from "@/data/accessories";
import {categories,categoryBrands} from "@/data/categories";
export const all=[...mainProducts,...accessories];
export const inr=(n:number)=>"₹"+n.toLocaleString("en-IN");
export const byId=(id:string)=>all.find(p=>p.id===id);
export const catName=(s:string)=>categories.find(c=>c.slug===s)?.name??s;
export const search=(q:string)=>{const t=q.toLowerCase().trim().split(/\s+/);return all.filter(p=>{const h=`${p.name} ${p.brand} ${catName(p.category)} ${p.accessory?"accessories accessory":""}`.toLowerCase();return t.every(w=>h.includes(w))})};
export const brandSuggestions=(q:string)=>[...new Set(all.map(p=>p.brand))]
 .filter(b=>b.toLowerCase().includes(q.toLowerCase().trim()))
 .slice(0,5);

export const validateCatalog=()=> {
 const issues:string[]=[];
 const ids=new Set<string>(),slugs=new Set<string>(),variantIds=new Set<string>(),images=new Map<string,string[]>();
 all.forEach(p=>{
  if(ids.has(p.id))issues.push(`Duplicate product id: ${p.id}`);ids.add(p.id);
  if(slugs.has(p.slug))issues.push(`Duplicate slug: ${p.slug}`);slugs.add(p.slug);
  if(!p.name||!p.brand||!p.category||!p.modelNumber||!p.description||!p.image)issues.push(`Missing required catalog data: ${p.id}`);
  if(p.image&&!/\.(svg|png|jpe?g|webp)$/i.test(p.image))issues.push(`Invalid image format or path: ${p.id}`);
  const users=images.get(p.image)??[];users.push(p.id);images.set(p.image,users);
  if(p.price<=0||p.originalPrice<p.price)issues.push(`Invalid price: ${p.id}`);
  if(p.discount!==Math.round((1-p.price/p.originalPrice)*100))issues.push(`Discount mismatch: ${p.id}`);
  p.variants.forEach(v=>{
   if(variantIds.has(v.id))issues.push(`Duplicate variant id: ${v.id}`);variantIds.add(v.id);
   if(v.price<=0||v.originalPrice<v.price)issues.push(`Invalid variant price: ${v.id}`);
  });
  Object.entries(images).forEach(([image,ids])=>{
   if(ids.length>1&&!image.includes("/accessories/"))issues.push(`Duplicate product image assignment: ${image}`);
  });
  Object.entries(categoryBrands).forEach(([category,brands])=>{
   brands.forEach(brand=>{
    if(!brand.logo||!/^\/images\/brands\/.+\.svg$/i.test(brand.logo))issues.push(`Missing brand logo: ${category}/${brand.name}`);
   });
  });
 });
 if(process.env.NODE_ENV==="development"&&issues.length)console.warn("[Catalog validation]",issues);
 return issues;
};
if(process.env.NODE_ENV==="development")validateCatalog();
