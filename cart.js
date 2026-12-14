const API = 'https://server-rho-eight-38.vercel.app';

function formatCurrency(unit) {
  return `Ksh.${(Math.floor(unit * 12)).toFixed(2)}`;
}

let cart = []
let PRODUCTS = []
let subtotalValue = 0;

const cartItemsContainer = document.getElementById('cart-items');
const headerItemsCount = document.getElementById('header-items-count');
const summaryItemsCount = document.getElementById('summary-items-count');
const summarySubtotal = document.getElementById('summary-subtotal');
const summaryDelivery = document.getElementById('summary-delivery');
const summaryDeliveryDate = document.getElementById('summary-delivery-date');
const selectedDeliveryBanner = document.getElementById('selected-delivery-banner');
const cartTotalElement = document.getElementById('cart-total');
const placeOrderBtn = document.getElementById('place-order-btn');
const orderFeedback = document.getElementById('order-feedback');

function getFormattedDate(daysToAdd) {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });
}

// Populate delivery dates and set default date displays
function renderDeliveryDates() {
  const standardDate = getFormattedDate(5);
  const expressDate = getFormattedDate(2);
  const priorityDate = getFormattedDate(1);

  document.getElementById('date-standard').innerText = standardDate;
  document.getElementById('date-express').innerText = expressDate;
  document.getElementById('date-priority').innerText = priorityDate;

  // Set initial default delivery date (Standard is checked by default)
  selectedDeliveryBanner.innerText = standardDate;
  summaryDeliveryDate.innerText = standardDate;
}

function getSelectedDeliveryOption() {
  const selectedRadio = document.querySelector('input[name="delivery"]:checked');
  const deliveryUnit = selectedRadio ? Number(selectedRadio.value) : 0;
  const deliveryDate = selectedRadio
    ? selectedRadio.closest('.delivery-option').querySelector('.option-date').innerText
    : getFormattedDate(5);

  return { deliveryUnit, deliveryDate };
}

function updateOrderSummary(totalItemsCount) {
  const { deliveryUnit, deliveryDate } = getSelectedDeliveryOption();
  const activeDeliveryUnit = cart.length > 0 ? deliveryUnit : 0;
  const grandTotalUnit = subtotalValue + activeDeliveryUnit;

  // Update header & summary item counts
  headerItemsCount.innerText = `${totalItemsCount} ${totalItemsCount === 1 ? 'item' : 'items'}`;
  summaryItemsCount.innerText = totalItemsCount;

  // Update prices & delivery date
  summarySubtotal.innerText = formatCurrency(subtotalValue);
  summaryDelivery.innerText = formatCurrency(activeDeliveryUnit);
  summaryDeliveryDate.innerText = deliveryDate;
  selectedDeliveryBanner.innerText = deliveryDate;
  cartTotalElement.innerText = formatCurrency(grandTotalUnit);

  placeOrderBtn.disabled = cart.length === 0;
}

async function updateCart() {
  const response = await fetch(`${API}/api/products`);
  PRODUCTS = await response.json();

  const responseItems = await fetch(`${API}/api/cart`);
  const cartItems = await responseItems.json();
  cart = cartItems.cart || [];
  cartItemsContainer.innerHTML = '';
  subtotalValue = 0;
  let totalItemsCount = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<div class="empty-cart-msg">Your cart is currently empty.</div>`;
    updateOrderSummary(0);
    return;
  }

  cart.forEach(item => {
    const matchingProduct = PRODUCTS.find(product => item.id === product.id);
    if (!matchingProduct) return;

    subtotalValue += matchingProduct.price * item.quantity;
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
      <i class="fa-solid fa-trash-can remove-item-btn" title="Remove item"></i>
    `;

    cartItem.querySelector('.qty-minus').addEventListener('click', () => changeQuantity(item.id, -1));
    cartItem.querySelector('.qty-plus').addEventListener('click', () => changeQuantity(item.id, 1));
    cartItem.querySelector('.remove-item-btn').addEventListener('click', () => removeCartItem(item.id));

    cartItemsContainer.appendChild(cartItem);
  });

  updateOrderSummary(totalItemsCount);
}

async function changeQuantity(productId, delta) {
  await fetch(`${API}/api/cart/update`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: productId, delta })
  });
  updateCart();
}

async function removeCartItem(productId) {
  await fetch(`${API}/api/cart/remove`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: productId })
  });
  updateCart();
}

// Sync delivery date & fee across banner and summary when user switches radio options
document.querySelectorAll('input[name="delivery"]').forEach(radio => {
  radio.addEventListener('change', () => {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    updateOrderSummary(totalCount);
  });
});

// Place Order Handler
placeOrderBtn.addEventListener('click', async () => {
  if (cart.length === 0) return;

  const { deliveryUnit, deliveryDate } = getSelectedDeliveryOption();

  const orderPayload = {
    orderId : crypto.randomUUID(),
    items: cart,
    totalItems: cart.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: subtotalValue,
    deliveryFee: deliveryUnit,
    total: subtotalValue + deliveryUnit,
    deliveryDate
  };

  try {
    placeOrderBtn.disabled = true;
    placeOrderBtn.innerText = 'Placing order...';

    const res = await fetch(`${API}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });

    if (!res.ok) throw new Error('Order failed');

    orderFeedback.style.color = '#059669';
    orderFeedback.innerText = `Order placed! Arriving ${deliveryDate}.`;
    await updateCart();
  } catch (err) {
    orderFeedback.style.color = '#ef4444';
    orderFeedback.innerText = 'Failed to place order. Verify server is running.';
  } finally {
    placeOrderBtn.innerText = 'Place your order';
    placeOrderBtn.disabled = cart.length === 0;
  }
});

// Initialize page
renderDeliveryDates();
updateCart();
