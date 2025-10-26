import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { createClient } from "@/lib/supabase/server"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(request: NextRequest) {
  try {
    const { amount, cartItems, userId } = await request.json()

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      metadata: {
        userId,
      },
    })

    // Create order in database
    const supabase = await createClient()

    const { data: order } = await supabase
      .from("orders")
      .insert({
        user_id: userId,
        total_amount: amount / 100,
        status: "pending",
        stripe_payment_id: paymentIntent.id,
      })
      .select()
      .single()

    // Create order items
    if (order) {
      const orderItems = cartItems.map((item: any) => ({
        order_id: order.id,
        product_id: item.products.id,
        quantity: item.quantity,
        price: item.products.price,
      }))

      await supabase.from("order_items").insert(orderItems)
    }

    return NextResponse.json({ clientSecret: paymentIntent.client_secret })
  } catch (error) {
    console.error("Payment intent error:", error)
    return NextResponse.json({ error: "Failed to create payment intent" }, { status: 500 })
  }
}
