import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import { Hero } from "@/components/hero"

export default async function HomePage() {
  const supabase = await createClient()

  const { data: products } = await supabase.from("products").select("*").limit(12)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <main className="container mx-auto px-4 py-12">
        <section>
          <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
          <ProductGrid products={products || []} />
        </section>
      </main>
    </div>
  )
}
