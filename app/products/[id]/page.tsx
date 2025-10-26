import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { ReviewSection } from "@/components/review-section"

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  const { data: product } = await supabase.from("products").select("*").eq("id", params.id).single()

  const { data: reviews } = await supabase
    .from("reviews")
    .select("*, profiles(first_name, last_name)")
    .eq("product_id", params.id)
    .order("created_at", { ascending: false })

  if (!product) {
    return <div>Product not found</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div>
            <img src={product.image_url || "/placeholder.svg"} alt={product.name} className="w-full rounded-lg" />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">({product.reviews_count} reviews)</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-4xl font-bold text-primary">${product.price.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground">
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </p>
            </div>

            <p className="text-foreground">{product.description}</p>

            <div className="space-y-3">
              <AddToCartButton productId={product.id} />
              <Button variant="outline" className="w-full bg-transparent">
                Add to Wishlist
              </Button>
            </div>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Category:</span> {product.category}
                  </p>
                  <p>
                    <span className="font-semibold">Free Shipping:</span> On orders over $50
                  </p>
                  <p>
                    <span className="font-semibold">Returns:</span> 30-day return policy
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <ReviewSection productId={product.id} reviews={reviews || []} />
        </div>
      </main>
    </div>
  )
}
