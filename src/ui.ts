import { currentState } from "./state";
import type { Product } from "./types";

const appDiv=document.querySelector<HTMLDivElement>('#app')!;
export function renderApp(){
    switch (currentState.status){
        case 'idle':
        case 'loading':
            appDiv.innerHTML='<p>Loading data...</p>';
            break;
        case 'error':
            appDiv.innerHTML=`<p style="color:red">Error: ${currentState.error}</p>`;
            break;
        case 'success':
            renderDashboard(currentState.data.products);
            break;
    }
}

function renderDashboard(products: Product[]) {
     // HTML có ô search và danh sách sản phẩm
     appDiv.innerHTML = `
       <input type="text" id="searchInput" placeholder="Search products..." />
       <div id="productList">
         ${products.map(p => `
           <div class="card" data-id="${p.id}">
             <h3>${p.title}</h3>
             <p>Price: $${p.price}</p>
           </div>
         `).join('')}
       </div>`}