// Load cart items
function loadCart() {
  const cart = window.localStorage.getItem("cart") ? JSON.parse(window.localStorage.getItem("cart")) : []
  const cartItemsContainer = document.getElementById("cart-items")

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty</p>
                <a href="products.html" class="cta-button">Continue Shopping</a>
            </div>
        `
    return
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                <input type="number" value="${item.quantity}" readonly>
                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-total">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id}); loadCart(); updateTotal();">Remove</button>
        </div>
    `,
    )
    .join("")

  updateTotal()
}

function updateQuantity(productId, newQuantity) {
  const cart = window.localStorage.getItem("cart") ? JSON.parse(window.localStorage.getItem("cart")) : []
  if (newQuantity <= 0) {
    removeFromCart(productId)
  } else {
    const updatedCart = cart.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
    window.localStorage.setItem("cart", JSON.stringify(updatedCart))
  }
  loadCart()
}

function removeFromCart(productId) {
  const cart = window.localStorage.getItem("cart") ? JSON.parse(window.localStorage.getItem("cart")) : []
  const updatedCart = cart.filter((item) => item.id !== productId)
  window.localStorage.setItem("cart", JSON.stringify(updatedCart))
}

function updateCartItemQuantity(productId, newQuantity) {
  const cart = window.localStorage.getItem("cart") ? JSON.parse(window.localStorage.getItem("cart")) : []
  const updatedCart = cart.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
  window.localStorage.setItem("cart", JSON.stringify(updatedCart))
}

function updateTotal() {
  const cart = window.localStorage.getItem("cart") ? JSON.parse(window.localStorage.getItem("cart")) : []
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = cart.length > 0 ? 10 : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`
  document.getElementById("shipping").textContent = `$${shipping.toFixed(2)}`
  document.getElementById("tax").textContent = `$${tax.toFixed(2)}`
  document.getElementById("total").textContent = `$${total.toFixed(2)}`
}

function updateCartCount() {
  const cart = window.localStorage.getItem("cart") ? JSON.parse(window.localStorage.getItem("cart")) : []
  const cartCount = document.getElementById("cart-count")
  if (cartCount) {
    cartCount.textContent = cart.length
  }
}

// Checkout
document.addEventListener("DOMContentLoaded", () => {
  loadCart()

  const checkoutBtn = document.getElementById("checkout-btn")
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const cart = window.localStorage.getItem("cart") ? JSON.parse(window.localStorage.getItem("cart")) : []
      if (cart.length === 0) {
        alert("Your cart is empty")
        return
      }
      alert("Thank you for your purchase! Order placed successfully.")
      window.localStorage.removeItem("cart")
      updateCartCount()
      window.location.href = "index.html"
    })
  }
})
