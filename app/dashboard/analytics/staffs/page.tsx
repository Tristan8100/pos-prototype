"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// TYPES
type Staff = {
  id: number;
  name: string;
  role: string;
};

type Transaction = {
  id: number;
  staffId: number;
  total: number;
  items: number;
  date: string;
};

// MOCK STAFF
const staffList: Staff[] = [
  { id: 1, name: "Alice Johnson", role: "Manager" },
  { id: 2, name: "Bob Smith", role: "Barista" },
  { id: 3, name: "Charlie Lee", role: "Barista" },
];

// MOCK TRANSACTIONS
const transactions: Transaction[] = Array.from({ length: 50 }).map((_, i) => {
  const staffId = Math.floor(Math.random() * 3) + 1;
  return {
    id: i + 1,
    staffId,
    total: Math.floor(Math.random() * 500) + 100,
    items: Math.floor(Math.random() * 10) + 1,
    date: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString(),
  };
});

export default function StaffPerformance() {
  const [selectedStaff, setSelectedStaff] = useState<string>("all");
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");

  // FILTER TRANSACTIONS
  const filteredTransactions = transactions.filter((t) => {
    const staffMatch = selectedStaff === "all" || t.staffId === Number(selectedStaff);
    const fromMatch = fromDate ? new Date(t.date) >= new Date(fromDate) : true;
    const toMatch = toDate ? new Date(t.date) <= new Date(toDate) : true;
    return staffMatch && fromMatch && toMatch;
  });

  // AGGREGATE DATA BY STAFF
  const performanceData = staffList.map((s) => {
    const staffTx = filteredTransactions.filter((t) => t.staffId === s.id);
    const totalSales = staffTx.reduce((acc, t) => acc + t.total, 0);
    const totalItems = staffTx.reduce((acc, t) => acc + t.items, 0);
    const totalTransactions = staffTx.length;
    return {
      name: s.name,
      totalSales,
      totalItems,
      totalTransactions,
    };
  });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Staff Performance</h1>

      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <Select value={selectedStaff} onValueChange={setSelectedStaff}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select Staff" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Staff</SelectItem>
            {staffList.map((s) => (
              <SelectItem key={s.id} value={String(s.id)}>
                {s.name} ({s.role})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          type="date"
          placeholder="From"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
        <Input
          type="date"
          placeholder="To"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Sales */}
        <Card className="shadow rounded-2xl">
          <CardContent>
            <h2 className="font-semibold mb-2">Total Sales by Staff</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: any) => `$${value ?? 0}`} />
                <Legend />
                <Bar dataKey="totalSales" name="Total Sales ($)" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Items Sold */}
        <Card className="shadow rounded-2xl">
          <CardContent>
            <h2 className="font-semibold mb-2">Total Items Sold</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: any) => `$${value ?? 0}`} />
                <Legend />
                <Bar dataKey="totalItems" name="Items Sold" fill="#16a34a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Transactions Count */}
        <Card className="shadow rounded-2xl md:col-span-2">
          <CardContent>
            <h2 className="font-semibold mb-2">Number of Transactions</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: any) => `$${value ?? 0}`} />
                <Legend />
                <Bar dataKey="totalTransactions" name="Transactions" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}