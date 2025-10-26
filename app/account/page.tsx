import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { AccountTabs } from "@/components/account-tabs"
import { redirect } from "next/navigation"

export default async function AccountPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">My Account</h1>
        <AccountTabs user={user} profile={profile} />
      </main>
    </div>
  )
}
