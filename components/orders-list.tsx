"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Order {
  id: string
  total_amount: number
  status: string
  created_at: string
  order_items: Array<{
    product_id: string
    quantity: number
    price: number
  }>
}

export function OrdersList({ userId }: { userId: string }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await supabase
          .from("orders")
          .select("*, order_items(*)")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })

        setOrders(data || [])
      } catch (error) {
        console.error("Error fetching orders:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchOrders()
  }, [userId, supabase])

  if (isLoading) {
    return <div>Loading orders...</div>
  }

  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <p className="text-muted-foreground mb-4">You haven't placed any orders yet.</p>
          <Link href="/products">
            <Button>Start Shopping</Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Order #{order.id.slice(0, 8)}</CardTitle>
                <p className="text-sm text-muted-foreground">{new Date(order.created_at).toLocaleDateString()}</p>
              </div>
              <Badge variant={order.status === "completed" ? "default" : "secondary"}>{order.status}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              <p className="text-sm">
                <span className="font-semibold">Items:</span> {order.order_items?.length || 0}
              </p>
              <p className="text-lg font-bold">Total: ${order.total_amount.toFixed(2)}</p>
            </div>
            <Link href={`/orders/${order.id}`}>
              <Button variant="outline" size="sm" className="bg-transparent">
                View Details
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
