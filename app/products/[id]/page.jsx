"use client"

import { use } from "react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { useCart } from "@/context/cart-context"
import { CartProvider } from "@/context/cart-context"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { productsData } from "@/data/products"
import { ArrowLeft, ShoppingCart, Leaf, Sprout, TrendingUp } from "lucide-react"

function ProductDetailsContent({ product }) {
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const discountedPrice = product.discount
    ? (product.price * (1 - product.discount / 100)).toFixed(2)
    : product.price.toFixed(2)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            href="/products"
            className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>

          {/* Product Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Product Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted border border-border">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.discount > 0 && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold">
                  Save {product.discount}%
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-center space-y-6">
              {/* Category & Tags */}
              <div className="space-y-3">
                <span className="text-sm text-primary font-medium uppercase tracking-wide">{product.category}</span>
                {product.tags && product.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Name */}
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">{product.name}</h1>

              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-foreground">${discountedPrice}</span>
                {product.discount > 0 && (
                  <span className="text-xl text-muted-foreground line-through">${product.price.toFixed(2)}</span>
                )}
              </div>

              {/* Description */}
              <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>

              {/* Features */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-primary" />
                  <span className="text-foreground">100% Organic & Pesticide-free</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sprout className="w-5 h-5 text-primary" />
                  <span className="text-foreground">Farm fresh & naturally grown</span>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span className="text-foreground">{product.quantity} units in stock</span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 pt-4">
                <span className="text-foreground font-medium">Quantity:</span>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-foreground font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className={`w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold transition-all text-lg ${
                  isAdded
                    ? "bg-success text-primary-foreground"
                    : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {isAdded ? "Added to Cart!" : "Add to Cart"}
              </button>

              {/* Additional Info */}
              <div className="pt-4 border-t border-border">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Free Delivery</p>
                    <p className="text-foreground font-medium">On orders over $50</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Easy Returns</p>
                    <p className="text-foreground font-medium">30-day guarantee</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function ProductDetailsPage({ params }) {
  const resolvedParams = use(params)
  const product = productsData.find((p) => p.id === Number.parseInt(resolvedParams.id))

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
          <Link href="/products" className="text-primary hover:underline mt-4 inline-block">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <CartProvider>
      <ProductDetailsContent product={product} />
    </CartProvider>
  )
}
