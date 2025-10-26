import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import { Suspense } from "react"

async function CategoryProducts({ category }: { category: string }) {
  const supabase = await createClient()
  const decodedCategory = decodeURIComponent(category)

  const { data: products } = await supabase.from("products").select("*").eq("category", decodedCategory)

  return <ProductGrid products={products || []} />
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const decodedCategory = decodeURIComponent(params.category)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">{decodedCategory}</h1>
        <Suspense fallback={<div>Loading products...</div>}>
          <CategoryProducts category={params.category} />
        </Suspense>
      </main>
    </div>
  )
}
