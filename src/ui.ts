import { currentState } from "./state";
import type { Product, Category } from "./types";
import { debounce } from "./utils";

const appDiv = document.querySelector<HTMLDivElement>('#app')!;

let selectedCategory = '';
let searchTerm = '';

export function renderApp() {
    switch (currentState.status) {
        case 'idle':
        case 'loading':
            appDiv.innerHTML = '<div class="loading-spinner"><div class="spinner"></div><p>Loading data...</p></div>';
            break;
        case 'error':
            appDiv.innerHTML = `<div class="error-box"><p>Error: ${currentState.error}</p></div>`;
            break;
        case 'success':
            route(currentState.data.products, currentState.data.categories);
            break;
    }
}

function route(products: Product[], categories: Category[]) {
    const hash = window.location.hash;
    const match = hash.match(/^#\/product\/(\d+)$/);
    if (match) {
        const id = Number(match[1]);
        const product = products.find(p => p.id === id);
        if (product) {
            renderDetailPage(product);
            return;
        }
    }
    renderDashboard(products, categories);
}


window.addEventListener('hashchange', () => {
    if (currentState.status === 'success') {
        route(currentState.data.products, currentState.data.categories);
    }
});

function getFilteredProducts(products: Product[]): Product[] {
    let filtered = products;
    if (selectedCategory) {
        filtered = filtered.filter(p => p.category === selectedCategory);
    }
    if (searchTerm) {
        filtered = filtered.filter(p => p.title.toLowerCase().includes(searchTerm));
    }
    return filtered;
}

function generateProductHTML(products: Product[]) {
    if (products.length === 0) return `<p class="no-results">No products found.</p>`;

    return products.map(p => `
        <div class="card" data-id="${p.id}">
            <div class="card-img-wrap">
                <img src="${p.thumbnail}" alt="${p.title}" loading="lazy" />
            </div>
            <div class="card-body">
                <h3>${p.title}</h3>
                <span class="card-category">${p.category}</span>
                <p class="card-price">$${p.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

function renderDetailPage(product: Product) {
    appDiv.innerHTML = `
        <div class="detail-page">
            <p><a href="#/" id="backBtn">&larr; Back to list</a></p>
            <img src="${product.thumbnail}" alt="${product.title}" style="width:100%;max-height:300px;object-fit:cover;display:block;border:1px solid #ccc" />
            <h1>${product.title}</h1>
            <p><b>Category:</b> ${product.category}</p>
            <p><b>Price:</b> $${product.price.toFixed(2)}</p>
            ${product.brand ? `<p><b>Brand:</b> ${product.brand}</p>` : ''}
            <p><b>Rating:</b> ${product.rating ?? 'N/A'} / 5</p>
            <p><b>Stock:</b> ${product.stock ?? 'N/A'}</p>
            <p style="margin-top:12px">${product.description}</p>
        </div>
    `;
}

function renderDashboard(products: Product[], categories: Category[]) {
    const filtered = getFilteredProducts(products);

    appDiv.innerHTML = `
       <div class="dashboard-header">
            <h1>Product Dashboard</h1>
            <div class="toolbar">
                <input type="text" id="searchInput" placeholder="Search products..." value="${searchTerm}" />
                <select id="categoryFilter">
                    <option value="">All Categories</option>
                    ${categories.map(c => `<option value="${c.slug}" ${selectedCategory === c.slug ? 'selected' : ''}>${c.name}</option>`).join('')}
                </select>
            </div>
       </div>
       <div id="productList">
          ${generateProductHTML(filtered)}
       </div>`;

    const searchInput = document.querySelector<HTMLInputElement>('#searchInput')!;
    const handleSearch = debounce((event: Event) => {
        const target = event.target as HTMLInputElement;
        searchTerm = target.value.toLowerCase();
        renderDashboard(products, categories);
    }, 400);
    searchInput.addEventListener('input', handleSearch);


    const categoryFilter = document.querySelector<HTMLSelectElement>('#categoryFilter')!;
    categoryFilter.addEventListener('change', () => {
        selectedCategory = categoryFilter.value;
        renderDashboard(products, categories);
    });

  
    const productList = document.querySelector<HTMLDivElement>('#productList')!;
    productList.addEventListener('click', (e) => {
        const card = (e.target as HTMLElement).closest<HTMLDivElement>('.card');
        if (!card) return;
        const id = card.dataset.id;
        window.location.hash = `#/product/${id}`;
    });
}