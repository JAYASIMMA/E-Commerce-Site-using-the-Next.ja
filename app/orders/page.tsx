import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { OrdersList } from "@/components/orders-list"
import { redirect } from "next/navigation"

export default async function OrdersPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>
        <OrdersList userId={user.id} />
      </main>
    </div>
  )
}
