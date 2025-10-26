"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import Link from "next/link"
import { Star, ShoppingCart } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface Product {
  id: string
  name: string
  price: number
  image_url: string
  rating: number
  reviews_count: number
}

export function ProductCard({ product }: { product: Product }) {
  const [isAdding, setIsAdding] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleAddToCart = async () => {
    setIsAdding(true)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const { error } = await supabase.from("cart_items").upsert(
        {
          user_id: user.id,
          product_id: product.id,
          quantity: 1,
        },
        { onConflict: "user_id,product_id" },
      )

      if (error) throw error
      router.refresh()
    } catch (error) {
      console.error("Error adding to cart:", error)
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition">
      <Link href={`/products/${product.id}`}>
        <CardContent className="p-0">
          <img
            src={product.image_url || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-48 object-cover hover:opacity-90 transition"
          />
        </CardContent>
      </Link>
      <CardFooter className="flex flex-col gap-3 p-4">
        <Link href={`/products/${product.id}`} className="w-full">
          <h3 className="font-semibold text-sm line-clamp-2 hover:text-primary">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews_count})</span>
        </div>
        <div className="flex items-center justify-between w-full">
          <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
          <Button size="sm" onClick={handleAddToCart} disabled={isAdding}>
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
