// Mobile menu toggle
const hamburger = document.getElementById("hamburger")
const navMenu = document.querySelector(".nav-menu")

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active")
  })

  // Close menu when a link is clicked
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active")
    })
  })
}

// Load featured products on home page
function loadFeaturedProducts() {
  const bestsellersGrid = document.getElementById("bestsellers-grid")
  const featuredGrid = document.getElementById("featured-grid")
  const products = [
    {
      id: 1,
      name: "Product 1",
      category: "Category 1",
      price: 19.99,
      badge: "Bestseller",
      quantity: 10,
      image: "product1.jpg",
    },
    {
      id: 2,
      name: "Product 2",
      category: "Category 2",
      price: 29.99,
      badge: "Featured",
      quantity: 5,
      image: "product2.jpg",
    },
    {
      id: 3,
      name: "Product 3",
      category: "Category 1",
      price: 14.99,
      badge: "Bestseller",
      quantity: 20,
      image: "product3.jpg",
    },
    {
      id: 4,
      name: "Product 4",
      category: "Category 2",
      price: 39.99,
      badge: "Featured",
      quantity: 15,
      image: "product4.jpg",
    },
    { id: 5, name: "Product 5", category: "Category 1", price: 9.99, badge: "", quantity: 30, image: "product5.jpg" },
  ]

  if (bestsellersGrid) {
    const bestsellers = products.filter((p) => p.badge === "Bestseller").slice(0, 4)
    bestsellersGrid.innerHTML = bestsellers.map((product) => createProductCard(product)).join("")
  }

  if (featuredGrid) {
    const featured = products.filter((p) => p.badge === "Featured").slice(0, 4)
    featuredGrid.innerHTML = featured.map((product) => createProductCard(product)).join("")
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

// Load on page load
document.addEventListener("DOMContentLoaded", () => {
  loadFeaturedProducts()
})

function addToCart(productId) {
  // Placeholder for add to cart functionality
  console.log(`Product with ID ${productId} added to cart.`)
}
