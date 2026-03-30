"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";

// TYPES

type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

type Purchase = {
  id: number;
  productName: string;
  quantity: number;
  date: string;
  customerId: number; // added to type so TS recognizes it
};

// MOCK DATA
const mockCustomers: Customer[] = [
  { id: 1, name: "John Doe", email: "john@example.com", phone: "1234567890" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "0987654321" },
];

const mockPurchases: Purchase[] = [
  { id: 1, productName: "Iced Coffee", quantity: 2, date: "2026-03-01", customerId: 1 },
  { id: 2, productName: "Milk Tea", quantity: 1, date: "2026-03-03", customerId: 1 },
  { id: 3, productName: "Latte", quantity: 3, date: "2026-03-02", customerId: 2 },
];

export default function CustomerDetailsPage() {
  const params = useParams();
  const customerId = Number(params.id); // match Next.js [id] param

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  useEffect(() => {
    // Fetch the single customer
    const foundCustomer = mockCustomers.find(c => c.id === customerId) || null;
    setCustomer(foundCustomer);

    // Fetch purchases only for this customer
    const customerPurchases = mockPurchases.filter(p => p.customerId === customerId);
    setPurchases(customerPurchases);
  }, [customerId]);

  if (!customer) return <p className="p-6">Customer not found.</p>;

  return (
    <div className="p-6 space-y-4">
      <Card className="rounded-2xl shadow p-4">
        <CardContent>
          <h1 className="text-2xl font-bold">{customer.name}</h1>
          <p>Email: {customer.email}</p>
          <p>Phone: {customer.phone}</p>
        </CardContent>
      </Card>

      <h2 className="text-xl font-semibold pt-4">Purchase History</h2>
      <div className="space-y-3">
        {purchases.length === 0 && <p>No purchases yet.</p>}
        {purchases.map(purchase => (
          <Card key={purchase.id} className="rounded-2xl shadow">
            <CardContent>
              <p className="font-semibold">{purchase.productName}</p>
              <p>Quantity: {purchase.quantity}</p>
              <p>Date: {purchase.date}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}