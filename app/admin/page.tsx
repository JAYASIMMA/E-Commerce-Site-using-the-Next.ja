import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { AdminDashboard } from "@/components/admin-dashboard"
import { redirect } from "next/navigation"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // In a real app, you'd check if user is admin
  // For now, we'll allow access to anyone logged in
  // You should add an is_admin column to profiles table

  const { data: stats } = await supabase.rpc("get_admin_stats")

  const { data: recentOrders } = await supabase
    .from("orders")
    .select("*, profiles(first_name, last_name)")
    .order("created_at", { ascending: false })
    .limit(10)

  const { data: products } = await supabase.from("products").select("*")

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
        <AdminDashboard recentOrders={recentOrders || []} products={products || []} />
      </main>
    </div>
  )
}
