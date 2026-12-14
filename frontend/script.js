
const API = 'https://server-rho-eight-38.vercel.app';
let PRODUCTS = []
let cart = []

const cartCountElement = document.getElementById('cart-count');
const cartIconBtn = document.getElementById('cart-icon-btn');

function formatCurrency(unit) {
    return `Ksh.${(Math.floor(unit * 12)).toFixed(2)}`;
}

let currentCategory = "all";
let searchQuery = "";

export function updateCartQuantity(cart){
    const totalCartQuantity =  cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    cartCountElement.innerText = totalCartQuantity
}
// Homepage DOM Elements
const productsContainer = document.getElementById('products-container');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');

// --- Storefront Interface Renderer ---

async function renderProducts() {

    if (!productsContainer) return;

    const response = await fetch(`${API}/api/products`)
    const data = await response.json()
    PRODUCTS = data

    const responseItems = await fetch(`${API}/api/cart`)
    const cartItems = await responseItems.json()
    cart = cartItems.cart
    updateCartQuantity(cart)

    const filteredProducts = PRODUCTS.filter(product => {

        const matchesCategory =
            currentCategory === 'all' ||
            product.category === currentCategory;

        const matchesSearch =
            product.title.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    productsContainer.innerHTML = '';

    if (filteredProducts.length === 0) {

        productsContainer.innerHTML = `
            <p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #888;">
                No matching items discovered.
            </p>
        `;

        return;
    }

    filteredProducts.forEach(product => {

        const productCard = document.createElement('div');

        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">

            <div class="product-info">
                <h4 class="product-title">${product.title}</h4>
                <p class="product-price">${formatCurrency(product.price)}</p>
            </div>

            <button class="add-to-cart-btn" data-id="${product.id}">
                Add to Cart
            </button>
        `;

        productsContainer.appendChild(productCard);
    });
}


async function addToCart(productId) {

    const product = PRODUCTS.find(p => p.id === productId);

    if (!product) return;

    try {

        const response = await fetch(`${API}/api/cart`, {
            method: 'POST',

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                id: productId,
                quantity: 1
            })
        });

        if (!response.ok) {
            throw new Error("Unable to add product to cart.");
        }

        const result = await response.json();

        showCartToast(product.title);

        console.log("Cart updated:", result.cart);
        updateCartQuantity(result.cart)

    } catch (error) {

        console.error("Add to cart error:", error);

        alert("Something went wrong while adding this product.");

    }
}

if (productsContainer) {

    productsContainer.addEventListener('click', (e) => {

        const button = e.target.closest('.add-to-cart-btn');

        if (!button) return;

        const productId = Number(button.dataset.id);

        addToCart(productId);

    });

}

// --- Search Products ---

if (searchInput) {

    searchInput.addEventListener('input', (e) => {

        searchQuery = e.target.value;

        renderProducts();

    });

}

// --- Category Filtering ---

filterButtons.forEach(button => {

    button.addEventListener('click', (e) => {

        filterButtons.forEach(btn => btn.classList.remove('active'));

        e.currentTarget.classList.add('active');

        currentCategory = e.currentTarget.dataset.category;

        renderProducts();

    });

});

// --- Cart Toast Notification ---

function showCartToast(productTitle) {

    const container = document.getElementById('toast-container');

    if (!container) return;

    const toast = document.createElement('div');

    toast.className = 'cart-toast';

    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">🛒</span>

            <div class="toast-message">
                Added <strong></strong> to your cart!
            </div>
        </div>

        <a href="./cart.html" class="toast-action">
            View Cart →
        </a>
    `;

    toast.querySelector('strong').textContent = productTitle;

    container.appendChild(toast);

    setTimeout(() => {

        toast.classList.add('fade-out');

        toast.addEventListener('animationend', (e) => {

            if (e.animationName === 'toastSlideOut') {
                toast.remove();
            }

        });

    }, 3500);

}

cartIconBtn.addEventListener("click",()=>{
    window.location.href = "./cart.html"
})

renderProducts();