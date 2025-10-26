"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { ShoppingCart, User, LogOut, Menu, X } from "lucide-react"

export function Header() {
  const [user, setUser] = useState<any>(null)
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    router.push("/")
    router.refresh()
  }

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary">
          ecommerce
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-foreground hover:text-primary transition">
            Products
          </Link>
          <Link href="/categories" className="text-foreground hover:text-primary transition">
            Categories
          </Link>
          <Link href="/deals" className="text-foreground hover:text-primary transition">
            Deals
          </Link>
        </nav>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/cart">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="w-5 h-5" />
            </Button>
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/account">
                <Button variant="ghost" size="icon">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          ) : (
            <Link href="/auth/login">
              <Button>Login</Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t p-4 space-y-4">
          <Link href="/products" className="block text-foreground hover:text-primary">
            Products
          </Link>
          <Link href="/categories" className="block text-foreground hover:text-primary">
            Categories
          </Link>
          <Link href="/cart" className="block text-foreground hover:text-primary">
            Cart
          </Link>
          {user ? (
            <>
              <Link href="/account" className="block text-foreground hover:text-primary">
                Account
              </Link>
              <Button className="w-full bg-transparent" variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <Link href="/auth/login" className="block">
              <Button className="w-full">Login</Button>
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
