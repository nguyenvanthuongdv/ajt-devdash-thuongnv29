import type {Product} from './types';
export type AppState=
|{status:'idle'}
|{status:'loading'}
|{status:'success';data:{products:Product[];categories:String[]}}
|{status:'error';error:string};
export let currentState:AppState={status:'idle'};
export function setState(newState:AppState):void{
    currentState=newState;
}