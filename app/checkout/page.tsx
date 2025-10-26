import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { CheckoutForm } from "@/components/checkout-form"
import { OrderSummary } from "@/components/order-summary"
import { redirect } from "next/navigation"

export default async function CheckoutPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: cartItems } = await supabase.from("cart_items").select("*, products(*)").eq("user_id", user.id)

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!cartItems || cartItems.length === 0) {
    redirect("/cart")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CheckoutForm profile={profile} cartItems={cartItems} />
          </div>
          <div>
            <OrderSummary items={cartItems} />
          </div>
        </div>
      </main>
    </div>
  )
}
