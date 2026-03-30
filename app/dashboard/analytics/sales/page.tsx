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
  { id: 1, name: "Iced Coffee", category: "Coffee" },
  { id: 2, name: "Milk Tea", category: "Milk Tea" },
  { id: 3, name: "Latte", category: "Coffee" },
  { id: 4, name: "Cappuccino", category: "Coffee" },
  { id: 5, name: "Macchiato", category: "Coffee" },
];

const transactions = [
  { id: 101, date: "2026-03-01", total: 280, items: [{ productId: 1, quantity: 2 }] },
  { id: 102, date: "2026-03-02", total: 120, items: [{ productId: 4, quantity: 1 }] },
  { id: 103, date: "2026-03-03", total: 128, items: [{ productId: 3, quantity: 1 }] },
  { id: 104, date: "2026-03-05", total: 250, items: [{ productId: 2, quantity: 2 }] },
  { id: 105, date: "2026-03-08", total: 300, items: [{ productId: 5, quantity: 2 }] },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A569BD"];

export default function SalesOverview() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Filter transactions by date
  const filteredTx = transactions.filter((tx) => {
    const txDate = new Date(tx.date).getTime();
    const from = fromDate ? new Date(fromDate).getTime() : -Infinity;
    const to = toDate ? new Date(toDate).getTime() : Infinity;
    return txDate >= from && txDate <= to;
  });

  // Monthly gross sales
  const monthlySales = filteredTx.reduce((acc: any[], tx) => {
    const month = tx.date.slice(0, 7); // YYYY-MM
    const existing = acc.find((m) => m.month === month);
    if (existing) existing.total += tx.total;
    else acc.push({ month, total: tx.total });
    return acc;
  }, []);

  // Top-selling products
  const topProducts = products.map((p) => {
    const soldQty = filteredTx.reduce((sum, tx) => {
      const item = tx.items.find((i) => i.productId === p.id);
      return sum + (item ? item.quantity : 0);
    }, 0);
    return { name: p.name, quantity: soldQty };
  });

  // Category-wise sales
  const categorySales = Array.from(new Set(products.map((p) => p.category))).map((cat) => {
    const total = filteredTx.reduce((sum, tx) => {
      const items = tx.items.filter((i) =>
        products.find((p) => p.id === i.productId && p.category === cat)
      );
      const subTotal = items.reduce((s, i) => s + i.quantity * 100, 0); // mock price 100
      return sum + subTotal;
    }, 0);
    return { name: cat, total };
  });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Sales Overview</h1>

      {/* Date Filter */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          <Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          <Button onClick={() => { setFromDate(""); setToDate(""); }}>Reset</Button>
        </div>
      </Card>

      {/* Monthly Gross Sales */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Monthly Gross Sales</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={monthlySales}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#0088FE" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Top-Selling Products */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Top Selling Products</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={topProducts}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="quantity" fill="#00C49F" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Category Sales */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Category Sales</h2>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={categorySales} dataKey="total" nameKey="name" outerRadius={100} label>
              {categorySales.map((entry, index) => (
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