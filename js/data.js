const products = [
  {
    id: 1,
    name: "Red Apples",
    category: "fruits",
    price: 4.99,
    originalPrice: 6.99,
    image: "https://via.placeholder.com/300x300?text=Red+Apples",
    quantity: 12,
    description: "Fresh, crispy red apples from certified organic farms. Rich in fiber and vitamin C.",
    specs: {
      Origin: "Local Farm",
      Weight: "1 lbs",
      "Shelf Life": "2-3 weeks",
      Organic: "Yes",
    },
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Fresh Spinach",
    category: "vegetables",
    price: 3.49,
    originalPrice: 4.99,
    image: "https://via.placeholder.com/300x300?text=Fresh+Spinach",
    quantity: 8,
    description: "Tender, nutrient-rich spinach leaves. Perfect for salads, smoothies, and cooking.",
    specs: {
      Origin: "Greenhouse Farm",
      Weight: "5 oz",
      "Shelf Life": "4-5 days",
      Organic: "Yes",
    },
    badge: "Featured",
  },
  {
    id: 3,
    name: "Bananas",
    category: "fruits",
    price: 2.99,
    originalPrice: 3.99,
    image: "https://via.placeholder.com/300x300?text=Bananas",
    quantity: 20,
    description: "Naturally sweet bananas. Excellent source of potassium and energy.",
    specs: {
      Origin: "Tropical Farm",
      Weight: "1 bunch (3 lbs)",
      "Shelf Life": "3-5 days",
      Organic: "Yes",
    },
    badge: null,
  },
  {
    id: 4,
    name: "Carrots",
    category: "vegetables",
    price: 2.49,
    originalPrice: 3.49,
    image: "https://via.placeholder.com/300x300?text=Carrots",
    quantity: 15,
    description: "Crunchy, sweet carrots loaded with beta-carotene. Great for eye health.",
    specs: {
      Origin: "Root Vegetable Farm",
      Weight: "2 lbs",
      "Shelf Life": "2-3 weeks",
      Organic: "Yes",
    },
    badge: null,
  },
  {
    id: 5,
    name: "Blueberries",
    category: "fruits",
    price: 6.99,
    originalPrice: 8.99,
    image: "https://via.placeholder.com/300x300?text=Blueberries",
    quantity: 6,
    description: "Antioxidant-rich blueberries. Perfect for breakfast bowls or as a healthy snack.",
    specs: {
      Origin: "Berry Farm",
      Weight: "1 pint",
      "Shelf Life": "7-10 days",
      Organic: "Yes",
    },
    badge: "Featured",
  },
  {
    id: 6,
    name: "Broccoli",
    category: "vegetables",
    price: 3.99,
    originalPrice: 5.49,
    image: "https://via.placeholder.com/300x300?text=Broccoli",
    quantity: 10,
    description: "Fresh broccoli crowns. Packed with vitamins and minerals for optimal health.",
    specs: {
      Origin: "Vegetable Garden",
      Weight: "1 lb",
      "Shelf Life": "5-7 days",
      Organic: "Yes",
    },
    badge: null,
  },
  {
    id: 7,
    name: "Tomatoes",
    category: "vegetables",
    price: 4.49,
    originalPrice: 5.99,
    image: "https://via.placeholder.com/300x300?text=Tomatoes",
    quantity: 12,
    description: "Ripe, juicy tomatoes bursting with flavor. Ideal for salads and cooking.",
    specs: {
      Origin: "Greenhouse Farm",
      Weight: "2 lbs",
      "Shelf Life": "5-7 days",
      Organic: "Yes",
    },
    badge: "Bestseller",
  },
  {
    id: 8,
    name: "Organic Milk",
    category: "dairy",
    price: 5.99,
    originalPrice: 7.49,
    image: "https://via.placeholder.com/300x300?text=Organic+Milk",
    quantity: 8,
    description: "Fresh, cold organic whole milk from grass-fed cows. No added hormones.",
    specs: {
      Origin: "Local Dairy Farm",
      Volume: "1 gallon",
      "Shelf Life": "10-14 days",
      Organic: "Yes",
    },
    badge: null,
  },
  {
    id: 9,
    name: "Strawberries",
    category: "fruits",
    price: 5.49,
    originalPrice: 7.99,
    image: "https://via.placeholder.com/300x300?text=Strawberries",
    quantity: 7,
    description: "Sweet, juicy strawberries. Perfect for desserts or fresh eating.",
    specs: {
      Origin: "Berry Farm",
      Weight: "1 lb",
      "Shelf Life": "5-7 days",
      Organic: "Yes",
    },
    badge: "New",
  },
  {
    id: 10,
    name: "Bell Peppers",
    category: "vegetables",
    price: 3.99,
    originalPrice: 4.99,
    image: "https://via.placeholder.com/300x300?text=Bell+Peppers",
    quantity: 9,
    description: "Colorful bell peppers. Great source of vitamin C and adds flavor to dishes.",
    specs: {
      Origin: "Greenhouse Farm",
      Weight: "3 peppers",
      "Shelf Life": "2-3 weeks",
      Organic: "Yes",
    },
    badge: null,
  },
  {
    id: 11,
    name: "Cucumbers",
    category: "vegetables",
    price: 2.99,
    originalPrice: 3.99,
    image: "https://via.placeholder.com/300x300?text=Cucumbers",
    quantity: 11,
    description: "Crisp, refreshing cucumbers. Perfect for salads and hydration.",
    specs: {
      Origin: "Vegetable Farm",
      Weight: "2 cucumbers",
      "Shelf Life": "1-2 weeks",
      Organic: "Yes",
    },
    badge: null,
  },
  {
    id: 12,
    name: "Lettuce",
    category: "vegetables",
    price: 3.49,
    originalPrice: 4.49,
    image: "https://via.placeholder.com/300x300?text=Lettuce",
    quantity: 10,
    description: "Fresh, crisp lettuce leaves. Base for healthy salads and wraps.",
    specs: {
      Origin: "Greenhouse Farm",
      Weight: "1 head",
      "Shelf Life": "7-10 days",
      Organic: "Yes",
    },
    badge: null,
  },
]

// Cart functions
function getCart() {
  const cart = localStorage.getItem("cart")
  return cart ? JSON.parse(cart) : []
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart))
}

function addToCart(productId, quantity = 1) {
  const cart = getCart()
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    const product = products.find((p) => p.id === productId)
    if (product) {
      cart.push({
        ...product,
        quantity: quantity,
      })
    }
  }

  saveCart(cart)
  updateCartCount()
}

function removeFromCart(productId) {
  let cart = getCart()
  cart = cart.filter((item) => item.id !== productId)
  saveCart(cart)
  updateCartCount()
}

function updateCartItemQuantity(productId, quantity) {
  const cart = getCart()
  const item = cart.find((item) => item.id === productId)
  if (item) {
    item.quantity = quantity
    if (item.quantity <= 0) {
      removeFromCart(productId)
    } else {
      saveCart(cart)
    }
  }
  updateCartCount()
}

function updateCartCount() {
  const cart = getCart()
  const count = cart.reduce((total, item) => total + item.quantity, 0)
  const cartCountElements = document.querySelectorAll("#cart-count")
  cartCountElements.forEach((el) => (el.textContent = count))
}

// Initialize cart count on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount()
})
