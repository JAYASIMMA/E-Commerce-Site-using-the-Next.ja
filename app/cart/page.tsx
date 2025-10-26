import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { CartItems } from "@/components/cart-items"
import { CartSummary } from "@/components/cart-summary"
import { redirect } from "next/navigation"

export default async function CartPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: cartItems } = await supabase.from("cart_items").select("*, products(*)").eq("user_id", user.id)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        {cartItems && cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <CartItems items={cartItems} />
            </div>
            <div>
              <CartSummary items={cartItems} />
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">Your cart is empty</p>
            <a href="/products" className="text-primary hover:underline">
              Continue shopping
            </a>
          </div>
        )}
      </main>
    </div>
  )
}
