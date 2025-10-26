import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import Link from "next/link"
import { Suspense } from "react"

async function CategoriesList() {
  const supabase = await createClient()

  // Get unique categories from products
  const { data: products } = await supabase.from("products").select("category").not("category", "is", null)

  // Extract unique categories
  const categories = Array.from(new Set(products?.map((p) => p.category) || [])).sort()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category) => (
        <Link key={category} href={`/categories/${encodeURIComponent(category)}`} className="group">
          <div className="bg-card border rounded-lg p-8 hover:shadow-lg transition cursor-pointer">
            <h3 className="text-xl font-semibold group-hover:text-primary transition">{category}</h3>
            <p className="text-sm text-muted-foreground mt-2">Browse products in this category</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Shop by Category</h1>
        <Suspense fallback={<div>Loading categories...</div>}>
          <CategoriesList />
        </Suspense>
      </main>
    </div>
  )
}
