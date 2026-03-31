"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// MOCK DATA

const stats = [
  { title: "Total Sales Today", value: "₱12,540" },
  { title: "Orders Today", value: "86" },
  { title: "Active Staff", value: "5" },
  { title: "Products", value: "24" },
];

const recentTransactions = [
  { id: 1, customer: "John Doe", total: 250, status: "Completed" },
  { id: 2, customer: "Jane Smith", total: 180, status: "Completed" },
  { id: 3, customer: "Walk-in", total: 320, status: "Pending" },
];

const lowStock = [
  { id: 1, name: "Milk", stock: 10 },
  { id: 2, name: "Coffee Beans", stock: 5 },
  { id: 3, name: "Chocolate Syrup", stock: 8 },
];

export default function AdminDashboard() {
  return (
    <div className="p-6 space-y-6 w-full">
      
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your POS system
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="rounded-2xl shadow">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <h2 className="text-2xl font-bold">{stat.value}</h2>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* RECENT TRANSACTIONS */}
        <Card className="lg:col-span-2 rounded-2xl shadow">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex justify-between items-center border p-3 rounded-xl"
              >
                <div>
                  <p className="font-semibold">{tx.customer}</p>
                  <p className="text-sm text-muted-foreground">
                    Order #{tx.id}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-bold">₱{tx.total}</p>
                  <p
                    className={`text-sm ${
                      tx.status === "Completed"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {tx.status}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* LOW STOCK */}
        <Card className="rounded-2xl shadow">
          <CardHeader>
            <CardTitle>Low Stock Alert</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {lowStock.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border p-3 rounded-xl"
              >
                <span>{item.name}</span>
                <span className="text-red-600 font-bold">
                  {item.stock} left
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* QUICK ACTIONS */}
      <Card className="rounded-2xl shadow">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-3">
          <Button onClick={() => (window.location.href = "/dashboard/pos")}>
            New Transaction
          </Button>
          <Button onClick={() => (window.location.href = "/dashboard/products")}>
            Manage Products
          </Button>
          <Button onClick={() => (window.location.href = "/dashboard/inventory")}>
            Inventory
          </Button>
          <Button onClick={() => (window.location.href = "/dashboard/staff")}>
            Staff
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}