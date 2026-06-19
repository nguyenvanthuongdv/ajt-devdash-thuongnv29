export interface Product{
    id:number;
    title:string;
    description: string;
    price:number;
    category: string;
    thumbnail:string
}
export interface ProductResponse{
    products:Product[];
    total:number;
    skip:number;
    limit:number;
}
export type ProductSummary=Pick<Product,'id'| 'title'|'price'|'thumbnail'>;
