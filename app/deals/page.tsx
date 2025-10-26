import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import { Suspense } from "react"

async function DealsProducts() {
  const supabase = await createClient()

  // Get products with high ratings (deals/popular items)
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .gte("rating", 4.0)
    .order("rating", { ascending: false })
    .limit(20)

  return <ProductGrid products={products || []} />
}

export default function DealsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">Special Deals</h1>
        <p className="text-muted-foreground mb-8">Check out our best-rated products and special offers</p>
        <Suspense fallback={<div>Loading deals...</div>}>
          <DealsProducts />
        </Suspense>
      </main>
    </div>
  )
}
