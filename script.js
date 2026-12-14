/*let PRODUCTS = [
  { id: 1, title: "Wireless Headphones", price: 89.99, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80" },
  { id: 2, title: "Minimalist Leather Watch", price: 149.50, category: "accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80" },
  { id: 3, title: "Classic Cotton Hoodie", price: 45.00, category: "fashion", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80" },
  { id: 4, title: "Mechanical Gaming Keyboard", price: 110.00, category: "electronics", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80" },
  { id: 5, title: "Polarized Sports Sunglasses", price: 35.00, category: "accessories", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80" },
  { id: 6, title: "Leather Biker Jacket", price: 129.99, category: "fashion", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80" },
  { id: 7, title: "Red Street Sneakers", price: 95.00, category: "footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { id: 8, title: "Smart Fitness Watch", price: 199.00, category: "electronics", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80" },
  { id: 9, title: "Vintage Film Camera", price: 240.00, category: "electronics", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80" },
  { id: 10, title: "Everyday Travel Backpack", price: 59.99, category: "accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80" },
  { id: 11, title: "Flagship Smartphone", price: 699.00, category: "electronics", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80" },
  { id: 12, title: "Ultrabook Laptop", price: 899.00, category: "electronics", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80" },
  { id: 13, title: "Ergonomic Wireless Mouse", price: 29.99, category: "electronics", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80" },
  { id: 14, title: "Portable Bluetooth Speaker", price: 54.99, category: "electronics", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80" },
  { id: 15, title: "Designer Leather Handbag", price: 175.00, category: "accessories", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80" },
  { id: 16, title: "Slim Fit Blue Jeans", price: 52.00, category: "fashion", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80" },
  { id: 17, title: "Essential White T-Shirt", price: 19.99, category: "fashion", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80" },
  { id: 18, title: "Lightweight Running Shoes", price: 84.50, category: "footwear", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80" },
  { id: 19, title: "Classic Baseball Cap", price: 18.00, category: "accessories", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80" },
  { id: 20, title: "Luxury Perfume Bottle", price: 72.00, category: "beauty", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80" },
  { id: 21, title: "True Wireless Earbuds", price: 69.99, category: "electronics", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80" },
  { id: 22, title: "Slim Leather Wallet", price: 32.00, category: "accessories", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80" }
];
const API = 'https://server-rho-eight-38.vercel.app'

function formatCurrency(unit){
    return `Ksh.${(Math.floor(unit*12)).toFixed(2)}`
}

export let cart = [];
let order = [];
let currentCategory = "all";
let searchQuery = "";
let orderPost = {}

// DOM Elements Definitions
const productsContainer = document.getElementById('products-container');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartIconBtn = document.getElementById('cart-icon-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const checkoutBtn = document.getElementById('checkout-btn');

// --- Drawer Presentation Handlers ---
function toggleCart() {
    cartDrawer.classList.toggle('open');
    cartOverlay.classList.toggle('open');
}

cartIconBtn.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);
// --- Storefront Interface Renderer ---
async function renderProducts() {
    // Apply filters sequentially
/*
    const response = await fetch(`${API}/api/products`)
    const data = await response.json()
    PRODUCTS = data

    const responseItems = await fetch(`${API}/api/cart`)
    const cartItems = await responseItems.json()
    cart = cartItems.cart
    

    //updateCart()   
    const filteredProducts = PRODUCTS.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    productsContainer.innerHTML = '';

    if(filteredProducts.length === 0) {
        productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #888;">No matching items discovered.</p>`;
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
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsContainer.appendChild(productCard);
    });
}

document.querySelectorAll('.add-to-cart-btn').forEach(button=>{
    button.addEventListener('click',()=>console.log("Hello"))
})



// --- Shopping Cart Action Pipeline ---
window.addToCart = async function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    const response = await fetch(`${API}/api/cart`,{
        method : 'POST',
        headers : {
            "Content-Type" : 'application/json'
        },
        body : JSON.stringify({
            id : productId,
            quantity : 1
        })

    })

    const result = await response.json()
    showCartToast()
    cart = result.cart

    //updateCart();
};

/*function changeQuantity(productId, amount) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += amount;
    
    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }
    
    updateCart();
}

function removeCartItem(productId) {
    
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

/*function updateCart() {
    // Generate inner DOM structure for Cart
    cartItemsContainer.innerHTML = '';
    let totalValue = 0;
    let totalItemsCount = 0;


    cart.forEach(item => {
        const matchingProduct = PRODUCTS.find(product => item.id === product.id)
        totalValue += matchingProduct.price * item.quantity;
        totalItemsCount += item.quantity;

        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${matchingProduct.image}" alt="${matchingProduct.title}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-title">${matchingProduct.title}</div>
                <div class="cart-item-price">${formatCurrency(matchingProduct.price)}</div>
                <div class="cart-qty-controls">
                    <button class="qty-minus">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-plus">+</button>
                </div>
            </div>
            <i class="fa-solid fa-trash-can remove-item-btn"></i>
        `;

        // Register precise component element event handlers
        cartItem.querySelector('.qty-minus').addEventListener('click', () => changeQuantity(item.id, -1));
        cartItem.querySelector('.qty-plus').addEventListener('click', () => changeQuantity(item.id, 1));
        cartItem.querySelector('.remove-item-btn').addEventListener('click', () => removeCartItem(item.id));

        cartItemsContainer.appendChild(cartItem);
    });

    // Mirror updates to total displays
    cartTotalElement.innerText = `${formatCurrency(totalValue)}`;
    cartCountElement.innerText = totalItemsCount;
}

// --- Live Application Event Listeners ---
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.category;
        renderProducts();
    });
});*/


/*checkoutBtn.addEventListener('click',async () => {
    if(cart.length === 0) {
        alert("Your cart is currently empty!");
        return;
    }
    

    const postOrder = await fetch(`${API}/api/orders`,{
        method : 'POST',
        headers : {
            "Content-Type" : 'application/json'
        },
        body : JSON.stringify({
            id : crypto.randomUUID(),
            items : cart
        })
    })
    orderPost = await postOrder.json()
    showOrderSuccessToast(orderPost.order.id)

    cart = [];
    updateCart();
    toggleCart();
});
function showCartToast() {
  const container = document.getElementById('toast-container');
  if (!container) return;

  // 1. Create the toast element wrapper
  const toast = document.createElement('div');
  toast.className = 'cart-toast';

  // 2. Insert item-specific markup 
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">🛒</span>
      <div class="toast-message">
        Added <strong></strong> to your cart!
      </div>
    </div>
    <a href="./cart.html" class="toast-action">View Cart →</a>
  `;

  // 3. Mount to portal wrapper
  container.appendChild(toast);

  // 4. Trigger slide-out cleanup animation sequence after 3.5 seconds
  setTimeout(() => {
    toast.classList.add('fade-out');
    
    // Completely drop the node element from DOM tree once animation completes
    toast.addEventListener('animationend', (e) => {
      if (e.animationName === 'toastSlideOut') {
        toast.remove();
      }
    });
  }, 3500);
}


function showOrderSuccessToast(orderId) {
  const container = document.getElementById('success-toast-container');
  if (!container) return;

  // 1. Build fresh DOM node element
  const toast = document.createElement('div');
  toast.className = 'order-toast';

  // 2. Load context specific string layout template literal
  toast.innerHTML = `
    <div class="order-toast-content">
      <div class="order-toast-icon">✓</div>
      <div class="order-toast-text">
        <h4>Order Placed Successfully!</h4>
        <p>ID: #${orderId}</p>
      </div>
    </div>
    <a href="./track-order.html" class="order-toast-action">Track Order</a>
  `;

  // 3. Attach layout node inside DOM engine pipeline
  container.appendChild(toast);

  // 4. Fire automated cleanup process thread after 4.5 seconds
  setTimeout(() => {
    toast.classList.add('hide-out');
    
    toast.addEventListener('animationend', (event) => {
      if (event.animationName === 'orderSlideOut') {
        toast.remove();
      }
    });
  }, 4500);
}

renderProducts();*/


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