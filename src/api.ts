import type { ProductResponse, Category } from "./types";

export async function fetchJson<T>(url:string):Promise<T>{
    const res=await fetch(url);
    if(!res.ok){
        throw new Error(`Http Error ! Status ${res.status}`)
    }
    return (await res.json()) as T;
}
export const fetchProducts=()=>fetchJson<ProductResponse>('https://dummyjson.com/products?limit=100');
export const fetchCategories=()=>fetchJson<Category[]>('https://dummyjson.com/products/categories');