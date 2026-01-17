import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Organic - Premium Organic Grocery Store",
  description:
    "Shop fresh organic fruits and vegetables. 100% organic, farm-fresh products delivered straight to your door. Healthy living starts here.",
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#f5f5f5",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
