export let PRODUCTS = []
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

    const response = await fetch(`${API}/api/products`)
    const data = await response.json()
    PRODUCTS = data

    const responseItems = await fetch(`${API}/api/cart`)
    const cartItems = await responseItems.json()
    cart = cartItems.cart



    updateCart()   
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

    updateCart();
};

function changeQuantity(productId, amount) {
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

function updateCart() {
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
});


checkoutBtn.addEventListener('click',async () => {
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


//document.querySelector(".newsletter-btn").addEventListener("")

renderProducts();
