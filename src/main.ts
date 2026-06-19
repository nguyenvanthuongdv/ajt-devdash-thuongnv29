import './style.css';
import { fetchCategories, fetchProducts } from "./api";
import { setState } from "./state";
import { renderApp } from "./ui";

async function initApp(){
  setState({status:'loading'});
  renderApp();
  try{
    const[productRes,categories]=await Promise.all([
      fetchProducts(),
      fetchCategories()
    ]);
    setState({status:'success',data:{products:productRes.products,categories}});

  } catch (error) {
    setState({status:'error',error: error instanceof Error ? error.message : 'Unknown error'});
  }finally{
    renderApp();
  }
}
initApp();