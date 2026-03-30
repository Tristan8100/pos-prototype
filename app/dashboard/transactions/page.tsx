"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// TYPES
type Transaction = {
  id: number;
  customer: string;
  items: {
    name: string;
    quantity: number;
    addons: { name: string; quantity: number; price: number }[];
    totalPrice: number;
  }[];
  subtotal: number;
  discountName: string;
  discountAmount: number;
  total: number;
  status: "Completed" | "Refunded" | "Pending";
};

// MOCK DATA
const initialTransactions: Transaction[] = [
  {
    id: 101,
    customer: "John Doe",
    items: [
      { name: "Iced Coffee", quantity: 2, addons: [{ name: "Extra Milk", quantity: 1, price: 10 }], totalPrice: 250 },
      { name: "Milk Tea", quantity: 1, addons: [], totalPrice: 100 },
    ],
    subtotal: 350,
    discountName: "PWD",
    discountAmount: 70,
    total: 280,
    status: "Completed",
  },
  {
    id: 102,
    customer: "Jane Smith",
    items: [
      { name: "Cappuccino", quantity: 1, addons: [], totalPrice: 120 },
    ],
    subtotal: 120,
    discountName: "None",
    discountAmount: 0,
    total: 120,
    status: "Refunded",
  },
  {
    id: 103,
    customer: "Alice Johnson",
    items: [
      { name: "Latte", quantity: 1, addons: [{ name: "Chocolate", quantity: 2, price: 20 }], totalPrice: 160 },
    ],
    subtotal: 160,
    discountName: "Senior",
    discountAmount: 32,
    total: 128,
    status: "Pending",
  },
];

export default function TransactionsPage() {
  const [transactions] = useState<Transaction[]>(initialTransactions);
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter(tx => {
    const matchesStatus = selectedStatus === "all" || tx.status === selectedStatus;
    const matchesSearch =
      tx.customer.toLowerCase().includes(search.toLowerCase()) ||
      String(tx.id).includes(search);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Transactions</h1>

      <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
        <Input
          placeholder="Search by customer or transaction ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />

        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
            <SelectItem value="Refunded">Refunded</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTransactions.map((tx) => (
          <Card key={tx.id} className="rounded-2xl shadow">
            <CardContent className="p-4 space-y-2">
              <h2 className="text-lg font-semibold">Transaction #{tx.id}</h2>
              <p className="text-sm">Customer: {tx.customer}</p>
              <p className="text-sm">
                Status:{" "}
                <span
                  className={`font-bold ${
                    tx.status === "Completed"
                      ? "text-green-600"
                      : tx.status === "Refunded"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {tx.status}
                </span>
              </p>
              <p className="text-sm">Total: ₱{tx.total}</p>

              <Button
                className="w-full"
                onClick={() => setSelectedTransaction(tx)}
              >
                View Receipt
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Receipt Dialog */}
      {selectedTransaction && (
        <Dialog open={true} onOpenChange={() => setSelectedTransaction(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                Transaction #{selectedTransaction.id} - Receipt
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-2 text-sm">
              <p>Customer: {selectedTransaction.customer}</p>
              <hr />
              {selectedTransaction.items.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <p>
                    {item.name} x{item.quantity} — ₱{item.totalPrice}
                  </p>
                  {item.addons.length > 0 && (
                    <div className="ml-4">
                      {item.addons.map((a, i) => (
                        <p key={i}>
                          {a.name} x{a.quantity} — ₱{a.price * a.quantity}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <hr />
              <p>Subtotal: ₱{selectedTransaction.subtotal}</p>
              <p>
                Discount ({selectedTransaction.discountName}): -₱
                {selectedTransaction.discountAmount}
              </p>
              <p className="font-bold">Total: ₱{selectedTransaction.total}</p>
            </div>

            <DialogFooter>
              <Button onClick={() => setSelectedTransaction(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}