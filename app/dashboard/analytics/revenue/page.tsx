"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

// MOCK DATA
const products = [
  { id: 1, name: "Iced Coffee", category: "Coffee", price: 70 },
  { id: 2, name: "Milk Tea", category: "Milk Tea", price: 60 },
  { id: 3, name: "Latte", category: "Coffee", price: 80 },
  { id: 4, name: "Cappuccino", category: "Coffee", price: 90 },
  { id: 5, name: "Macchiato", category: "Coffee", price: 100 },
];

const transactions = [
  { id: 101, date: "2026-03-01", items: [{ productId: 1, quantity: 2 }] },
  { id: 102, date: "2026-03-02", items: [{ productId: 4, quantity: 1 }] },
  { id: 103, date: "2026-03-03", items: [{ productId: 3, quantity: 1 }] },
  { id: 104, date: "2026-03-05", items: [{ productId: 2, quantity: 2 }] },
  { id: 105, date: "2026-03-08", items: [{ productId: 5, quantity: 2 }] },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A569BD"];

export default function RevenueAnalytics() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Filter transactions by date
  const filteredTx = transactions.filter((tx) => {
    const txDate = new Date(tx.date).getTime();
    const from = fromDate ? new Date(fromDate).getTime() : -Infinity;
    const to = toDate ? new Date(toDate).getTime() : Infinity;
    return txDate >= from && txDate <= to;
  });

  // Total revenue over time (line chart)
  const revenueOverTime = filteredTx.reduce((acc: any[], tx) => {
    const date = tx.date;
    const total = tx.items.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    const existing = acc.find((r) => r.date === date);
    if (existing) existing.total += total;
    else acc.push({ date, total });
    return acc;
  }, []);

  // Revenue by product
  const revenueByProduct = products.map((p) => {
    const total = filteredTx.reduce((sum, tx) => {
      const item = tx.items.find((i) => i.productId === p.id);
      return sum + (item ? item.quantity * p.price : 0);
    }, 0);
    return { name: p.name, total };
  });

  // Revenue by category
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const revenueByCategory = categories.map((cat) => {
    const total = filteredTx.reduce((sum, tx) => {
      const items = tx.items.filter((i) => {
        const product = products.find((p) => p.id === i.productId);
        return product?.category === cat;
      });
      return sum + items.reduce((s, i) => {
        const product = products.find((p) => p.id === i.productId);
        return s + (product ? product.price * i.quantity : 0);
      }, 0);
    }, 0);
    return { name: cat, total };
  });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Revenue Analytics</h1>

      {/* Date Filter */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          <Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          <Button onClick={() => { setFromDate(""); setToDate(""); }}>Reset</Button>
        </div>
      </Card>

      {/* Revenue Over Time */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Revenue Over Time</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={revenueOverTime}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value: any) => `$${value ?? 0}`} />
            <Line type="monotone" dataKey="total" stroke="#0088FE" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Revenue by Product */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Revenue by Product</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={revenueByProduct}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value: any) => `$${value ?? 0}`} />
            <Bar dataKey="total" fill="#00C49F" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Revenue by Category */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Revenue by Category</h2>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={revenueByCategory} dataKey="total" nameKey="name" outerRadius={100} label>
              {revenueByCategory.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}