interface CartItem {
  quantity: number
  products: {
    name: string
    price: number
  }
}

export function OrderSummary({ items }: { items: CartItem[] }) {
  const subtotal = items.reduce((sum, item) => sum + item.products.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const shipping = subtotal > 50 ? 0 : 10
  const total = subtotal + tax + shipping

  return (
    <div className="bg-card p-6 rounded-lg border">
      <h3 className="font-bold text-lg mb-4">Order Summary</h3>

      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
        {items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-sm">
            <span>
              {item.products.name} x {item.quantity}
            </span>
            <span>${(item.products.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="border-t pt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
        </div>
      </div>

      <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  )
}
