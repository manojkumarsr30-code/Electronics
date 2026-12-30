export type ProductVariant={
  id:string;
  name:string;
  price:number;
  originalPrice:number;
  stock:number;
  available:boolean;
  image?:string;
  specs?:Record<string,string>;
};

export type Product={
  id:string;
  slug:string;
  name:string;
  brand:string;
  modelNumber:string;
  category:string;
  subcategory:string;
  price:number;
  originalPrice:number;
  discount:number;
  image:string;
  gallery:string[];
  description:string;
  specs:Record<string,string>;
  variants:ProductVariant[];
  warranty:string;
  rating:number;
  reviews:number;
  available:boolean;
  featured:boolean;
  isNew:boolean;
  bestSeller:boolean;
  accessory:boolean;
  compatibleModels?:string[];
};
