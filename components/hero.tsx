import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to ShopHub</h1>
        <p className="text-lg md:text-xl mb-8 opacity-90">Discover amazing products at unbeatable prices</p>
        <Link href="/products">
          <Button size="lg" variant="secondary">
            Shop Now
          </Button>
        </Link>
      </div>
    </section>
  )
}
