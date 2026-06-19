export interface Product{
    id:number;
    title:string;
    description: string;
    price:number;
    category: string;
    thumbnail:string;
    brand:string;
    rating:number;
    stock:number;
    images:string[];
}
export interface ProductResponse{
    products:Product[];
    total:number;
    skip:number;
    limit:number;
}
export interface Category{
    slug:string;
    name:string;
    url:string;
}
export type ProductSummary=Pick<Product,'id'| 'title'|'price'|'thumbnail'>;
