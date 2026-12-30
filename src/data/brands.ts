import {mainProducts} from "./products";
export const brands=[...new Set(mainProducts.map(p=>p.brand))];
