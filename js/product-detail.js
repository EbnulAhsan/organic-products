// Get product ID from URL
function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search)
  return Number.parseInt(params.get("id"))
}

// Declare the products variable
const products = [
  {
    id: 1,
    name: "Product 1",
    category: "Category 1",
    price: 10.99,
    originalPrice: 15.99,
    image: "image1.jpg",
    quantity: 10,
  },
  { id: 2, name: "Product 2", category: "Category 2", price: 5.49, image: "image2.jpg", quantity: 5 },
  // Add more products here
]

// Declare the addToCart function
function addToCart(productId, quantity) {
  // Implementation of addToCart logic here
  console.log(`Adding ${quantity} of product ${productId} to cart.`)
}

// Load product details
function loadProductDetail() {
  const productId = getProductIdFromUrl()
  const product = products.find((p) => p.id === productId)

  if (!product) {
    document.getElementById("product-detail").innerHTML = "<p>Product not found</p>"
    return
  }

  // Update breadcrumb
  document.getElementById("breadcrumb-name").textContent = product.name

  // Update product detail
  const detailHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-detail-info">
            <p class="product-category">${product.category}</p>
            <h1>${product.name}</h1>
            <div class="product-detail-price">
                $${product.price.toFixed(2)}
                ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ""}
            </div>
            <p class="product-detail-description">${product.description}</p>
            
            <div class="product-detail-specs">
                ${Object.entries(product.specs)
                  .map(
                    ([key, value]) => `
                    <div class="spec-item">
                        <span class="spec-label">${key}</span>
                        <span class="spec-value">${value}</span>
                    </div>
                `,
                  )
                  .join("")}
            </div>

            <div class="quantity-selector">
                <label for="quantity">Quantity:</label>
                <div class="quantity-input">
                    <button onclick="decreaseQuantity()">−</button>
                    <input type="number" id="quantity" value="1" min="1" max="${product.quantity}">
                    <button onclick="increaseQuantity()">+</button>
                </div>
            </div>

            <button class="add-to-cart-large" onclick="addProductToCart(${product.id})">
                Add to Cart - $${product.price.toFixed(2)}
            </button>

            <p style="color: #10b981; font-weight: 600;">✓ In Stock (${product.quantity} available)</p>
        </div>
    `

  document.getElementById("product-detail").innerHTML = detailHTML

  // Load related products
  loadRelatedProducts(productId)
}

function loadRelatedProducts(currentProductId) {
  const relatedGrid = document.getElementById("related-products")
  if (relatedGrid) {
    const currentProduct = products.find((p) => p.id === currentProductId)
    const related = products
      .filter((p) => p.category === currentProduct.category && p.id !== currentProductId)
      .slice(0, 4)

    relatedGrid.innerHTML = related.map((product) => createProductCard(product)).join("")
  }
}

function createProductCard(product) {
  return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ""}
                </div>
                <p class="product-quantity">In stock: ${product.quantity}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="quick-view-btn" onclick="window.location.href='product-detail.html?id=${product.id}'">Quick View</button>
            </div>
        </div>
    `
}

function increaseQuantity() {
  const input = document.getElementById("quantity")
  const product = products.find((p) => p.id === getProductIdFromUrl())
  if (input.value < product.quantity) {
    input.value = Number.parseInt(input.value) + 1
  }
}

function decreaseQuantity() {
  const input = document.getElementById("quantity")
  if (input.value > 1) {
    input.value = Number.parseInt(input.value) - 1
  }
}

function addProductToCart(productId) {
  const quantity = Number.parseInt(document.getElementById("quantity").value)
  addToCart(productId, quantity)
  alert("Product added to cart!")
}

// Load on page load
document.addEventListener("DOMContentLoaded", () => {
  loadProductDetail()
})
