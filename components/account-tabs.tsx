"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProfileForm } from "@/components/profile-form"
import { OrdersList } from "@/components/orders-list"
import { User, Package } from "lucide-react"

export function AccountTabs({ user, profile }: { user: any; profile: any }) {
  return (
    <Tabs defaultValue="profile" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="profile" className="flex items-center gap-2">
          <User className="w-4 h-4" />
          Profile
        </TabsTrigger>
        <TabsTrigger value="orders" className="flex items-center gap-2">
          <Package className="w-4 h-4" />
          Orders
        </TabsTrigger>
      </TabsList>

      <TabsContent value="profile">
        <ProfileForm profile={profile} userId={user.id} userEmail={user.email} />
      </TabsContent>

      <TabsContent value="orders">
        <OrdersList userId={user.id} />
      </TabsContent>
    </Tabs>
  )
}
