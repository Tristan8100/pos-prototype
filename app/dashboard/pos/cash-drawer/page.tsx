"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";

// TYPES
type CashAdjustment = {
  id: number;
  type: "in" | "out";
  amount: number;
  reason: string;
  date: string;
};

// MOCK DATA
const initialCashDrawer = {
  openingAmount: 1000,
  currentAmount: 2500,
};

const initialAdjustments: CashAdjustment[] = [
  { id: 1, type: "in", amount: 500, reason: "Extra cash added", date: "2026-03-30 10:30 AM" },
  { id: 2, type: "out", amount: 200, reason: "Cash removed for deposit", date: "2026-03-30 1:00 PM" },
];

export default function CashDrawerPage() {
  const [cashDrawer, setCashDrawer] = useState(initialCashDrawer);
  const [adjustments, setAdjustments] = useState<CashAdjustment[]>(initialAdjustments);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ type: "in", amount: "", reason: "" });

  const handleAddAdjustment = () => {
    if (!form.amount || Number(form.amount) <= 0) return;

    const newAdj: CashAdjustment = {
      id: Date.now(),
      type: form.type as "in" | "out",
      amount: Number(form.amount),
      reason: form.reason,
      date: new Date().toLocaleString(),
    };

    setAdjustments((prev) => [newAdj, ...prev]);

    // Update current cash
    setCashDrawer((prev) => ({
      ...prev,
      currentAmount:
        form.type === "in"
          ? prev.currentAmount + Number(form.amount)
          : prev.currentAmount - Number(form.amount),
    }));

    setOpen(false);
    setForm({ type: "in", amount: "", reason: "" });
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Cash Drawer</h1>

      {/* Cash Summary */}
      <Card className="rounded-2xl shadow p-4">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Opening Amount</p>
            <p className="text-xl font-semibold">${cashDrawer.openingAmount.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Current Amount</p>
            <p className="text-xl font-semibold">${cashDrawer.currentAmount.toFixed(2)}</p>
          </div>

          {/* Add Adjustment Button */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Add Cash Adjustment</Button>
            </DialogTrigger>

            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add Cash Adjustment</DialogTitle>
              </DialogHeader>

              <div className="space-y-3">
                <select
                  className="w-full border rounded p-2"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="in">Cash In</option>
                  <option value="out">Cash Out</option>
                </select>

                <Input
                  placeholder="Amount"
                  type="number"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />

                <Input
                  placeholder="Reason"
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                />
              </div>

              <DialogFooter>
                <Button onClick={handleAddAdjustment}>Add</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </Card>

      {/* Adjustment History */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Adjustment History</h2>
        {adjustments.length === 0 && <p className="text-sm text-muted-foreground">No adjustments yet.</p>}
        {adjustments.map((adj) => (
          <Card key={adj.id} className="rounded-2xl shadow">
            <CardContent className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">{adj.date}</p>
                <p>
                  <span className={adj.type === "in" ? "text-green-600" : "text-red-600"}>
                    {adj.type === "in" ? "+" : "-"}${adj.amount.toFixed(2)}
                  </span>{" "}
                  - {adj.reason}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}