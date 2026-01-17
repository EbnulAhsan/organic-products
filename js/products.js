const products = [
  {
    id: 1,
    name: "Product 1",
    category: "Category 1",
    price: 19.99,
    image: "image1.jpg",
    badge: "New",
    originalPrice: 29.99,
    quantity: 10,
  },
  { id: 2, name: "Product 2", category: "Category 2", price: 29.99, image: "image2.jpg", quantity: 5 },
  { id: 3, name: "Product 3", category: "Category 1", price: 9.99, image: "image3.jpg", badge: "Sale", quantity: 20 },
  // Add more products here
]

let filteredProducts = [...products]

// Load all products
function loadProducts() {
  const grid = document.getElementById("products-grid")
  if (grid) {
    grid.innerHTML = filteredProducts.map((product) => createProductCard(product)).join("")
    addProductCardListeners()
  }
}

// Filter products
function filterProducts() {
  const searchInput = document.getElementById("search-input").value.toLowerCase()
  const categoryFilter = document.querySelector('input[name="category"]:checked').value
  const priceFilter = Number.parseInt(document.getElementById("price-range").value)

  filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchInput) || product.description.toLowerCase().includes(searchInput)
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    const matchesPrice = product.price <= priceFilter

    return matchesSearch && matchesCategory && matchesPrice
  })

  loadProducts()
}

// Add event listeners
document.addEventListener("DOMContentLoaded", () => {
  loadProducts()

  const searchInput = document.getElementById("search-input")
  const categoryRadios = document.querySelectorAll('input[name="category"]')
  const priceRange = document.getElementById("price-range")
  const priceValue = document.getElementById("price-value")

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts)
  }

  categoryRadios.forEach((radio) => {
    radio.addEventListener("change", filterProducts)
  })

  if (priceRange) {
    priceRange.addEventListener("input", (e) => {
      priceValue.textContent = e.target.value
      filterProducts()
    })
  }
})

function addProductCardListeners() {
  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px)"
    })
    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })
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
