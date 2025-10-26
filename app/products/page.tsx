import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import { Suspense } from "react"

async function ProductsList() {
  const supabase = await createClient()
  const { data: products } = await supabase.from("products").select("*")

  return <ProductGrid products={products || []} />
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">All Products</h1>
        <Suspense fallback={<div>Loading products...</div>}>
          <ProductsList />
        </Suspense>
      </main>
    </div>
  )
}
