import type {Product, Category} from './types';
export type AppState=
|{status:'idle'}
|{status:'loading'}
|{status:'success';data:{products:Product[];categories:Category[]}}
|{status:'error';error:string};
export let currentState:AppState={status:'idle'};
export function setState(newState:AppState):void{
    currentState=newState;
}