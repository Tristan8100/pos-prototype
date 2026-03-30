"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// TYPES
type Attendance = {
  date: string;
  clockIn: string;
  clockOut: string;
};

type Transaction = {
  id: number;
  date: string;
  product: string;
  amount: number;
};

type Staff = {
  id: number;
  name: string;
  role: string;
  attendance: Attendance[];
  transactions: Transaction[];
};

// MOCK DATA
const staffData: Staff[] = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Manager",
    attendance: [
      { date: "2026-03-28", clockIn: "08:10", clockOut: "17:05" },
      { date: "2026-03-29", clockIn: "08:15", clockOut: "17:00" },
    ],
    transactions: [
      { id: 101, date: "2026-03-28", product: "Iced Coffee", amount: 120 },
      { id: 102, date: "2026-03-29", product: "Latte", amount: 90 },
    ],
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Barista",
    attendance: [
      { date: "2026-03-28", clockIn: "09:00", clockOut: "18:00" },
    ],
    transactions: [
      { id: 103, date: "2026-03-28", product: "Milk Tea", amount: 100 },
    ],
  },
];

export default function StaffDetailsPage() {
  const params = useParams();
  const staffId = Number(params.id);

  const staff = staffData.find((s) => s.id === staffId);

  if (!staff) return <p className="p-6 text-red-600">Staff not found.</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">{staff.name}</h1>
      <p className="text-sm text-muted-foreground">Role: {staff.role}</p>

      <Tabs defaultValue="attendance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="attendance">
          <div className="space-y-2">
            {staff.attendance.map((a, idx) => (
              <Card key={idx} className="rounded-xl shadow">
                <CardContent className="p-4 flex justify-between">
                  <span>{a.date}</span>
                  <span>
                    {a.clockIn} - {a.clockOut}
                  </span>
                </CardContent>
              </Card>
            ))}
            {staff.attendance.length === 0 && <p>No attendance records found.</p>}
          </div>
        </TabsContent>

        <TabsContent value="transactions">
          <div className="space-y-2">
            {staff.transactions.map((t) => (
              <Card key={t.id} className="rounded-xl shadow">
                <CardContent className="p-4 flex justify-between">
                  <span>{t.date} — {t.product}</span>
                  <span>₱{t.amount.toFixed(2)}</span>
                </CardContent>
              </Card>
            ))}
            {staff.transactions.length === 0 && <p>No transactions found.</p>}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}