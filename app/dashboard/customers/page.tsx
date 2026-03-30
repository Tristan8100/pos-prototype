"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

// TYPE

type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

// MOCK DATA
const initialCustomers: Customer[] = [
  { id: 1, name: "John Doe", email: "john@example.com", phone: "1234567890" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "0987654321" },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) return;

    if (editing) {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === editing.id ? { ...c, ...form } : c
        )
      );
    } else {
      setCustomers((prev) => [
        ...prev,
        { id: Date.now(), ...form },
      ]);
    }

    setOpen(false);
    setEditing(null);
    setForm({ name: "", email: "", phone: "" });
  };

  const handleEdit = (customer: Customer) => {
    setEditing(customer);
    setForm({ name: customer.name, email: customer.email, phone: customer.phone });
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Customers</h1>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditing(null)}>Add Customer</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Customer" : "Create Customer"}</DialogTitle>
            </DialogHeader>

            <div className="space-y-3">
              <Input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <Input
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <Input
                placeholder="Phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <DialogFooter className="flex flex-col space-y-2">
              <Button onClick={handleSubmit}>{editing ? "Save Changes" : "Create"}</Button>
              {editing && (
                <Link href={`/dashboard/customers/${editing.id}`}>
                  <Button variant="secondary" className="w-full">View Customer</Button>
                </Link>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Input
        placeholder="Search customers by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id} className="rounded-2xl shadow">
            <CardContent className="p-4 space-y-3">
              <div>
                <h2 className="text-lg font-semibold">{customer.name}</h2>
                <p className="text-sm">Email: {customer.email}</p>
                <p className="text-sm">Phone: {customer.phone}</p>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => handleEdit(customer)}
              >
                Edit
              </Button>

              <Button
                variant="destructive"
                className="w-full"
                onClick={() => handleDelete(customer.id)}
              >
                Delete
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
