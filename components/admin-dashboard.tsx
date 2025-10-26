"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProductsManagement } from "@/components/products-management"
import { OrdersManagement } from "@/components/orders-management"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { Package, ShoppingCart, BarChart3 } from "lucide-react"

export function AdminDashboard({ recentOrders, products }: { recentOrders: any[]; products: any[] }) {
  return (
    <Tabs defaultValue="analytics" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="analytics" className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          Analytics
        </TabsTrigger>
        <TabsTrigger value="products" className="flex items-center gap-2">
          <Package className="w-4 h-4" />
          Products
        </TabsTrigger>
        <TabsTrigger value="orders" className="flex items-center gap-2">
          <ShoppingCart className="w-4 h-4" />
          Orders
        </TabsTrigger>
      </TabsList>

      <TabsContent value="analytics">
        <AnalyticsDashboard orders={recentOrders} />
      </TabsContent>

      <TabsContent value="products">
        <ProductsManagement products={products} />
      </TabsContent>

      <TabsContent value="orders">
        <OrdersManagement orders={recentOrders} />
      </TabsContent>
    </Tabs>
  )
}
