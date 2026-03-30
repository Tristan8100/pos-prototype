"use client";

import { useState } from "react";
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

type Ingredient = {
  id: number;
  name: string;
  image: string;
  stock: number;
};

// MOCK DATA
const initialInventory: Ingredient[] = [
  {
    id: 1,
    name: "Coffee Beans",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    stock: 100,
  },
  {
    id: 2,
    name: "Milk",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505",
    stock: 200,
  },
  {
    id: 3,
    name: "Sugar",
    image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15",
    stock: 150,
  },
];

export default function InventoryPage() {
  const [items, setItems] = useState<Ingredient[]>(initialInventory);

  const [open, setOpen] = useState(false);
  const [restockOpen, setRestockOpen] = useState(false);

  const [editing, setEditing] = useState<Ingredient | null>(null);
  const [selectedItem, setSelectedItem] = useState<Ingredient | null>(null);

  // ❗ EDIT FORM (NO STOCK HERE)
  const [form, setForm] = useState({ name: "", image: "" });

  // ✅ RESTOCK FORM (SEPARATE)
  const [restockForm, setRestockForm] = useState({ amount: "", reason: "" });

  const handleSubmit = () => {
    if (!form.name) return;

    if (editing) {
      setItems((prev) =>
        prev.map((i) =>
          i.id === editing.id ? { ...i, name: form.name, image: form.image } : i
        )
      );
    } else {
      setItems((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: form.name,
          image: form.image,
          stock: 0, // new items start with 0
        },
      ]);
    }

    setOpen(false);
    setEditing(null);
    setForm({ name: "", image: "" });
  };

  const handleEdit = (item: Ingredient) => {
    setEditing(item);
    setForm({ name: item.name, image: item.image });
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  // ✅ RESTOCK LOGIC ONLY HERE
  const handleRestock = () => {
    if (!selectedItem) return;

    setItems((prev) =>
      prev.map((i) =>
        i.id === selectedItem.id
          ? { ...i, stock: i.stock + Number(restockForm.amount) }
          : i
      )
    );

    setRestockOpen(false);
    setSelectedItem(null);
    setRestockForm({ amount: "", reason: "" });
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Inventory</h1>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditing(null)}>Add Ingredient</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit Ingredient" : "Create Ingredient"}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-3">
              <Input
                placeholder="Ingredient Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <Input
                placeholder="Image URL"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>

            <DialogFooter>
              <Button onClick={handleSubmit}>
                {editing ? "Save Changes" : "Create"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((item) => (
          <Card key={item.id} className="rounded-2xl shadow">
            <CardContent className="p-4 space-y-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-cover rounded-xl"
              />

              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <span className="text-sm">Stock: {item.stock}</span>
              </div>

              <div className="gap-2 p-2">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </Button>

                <Button
                  className="w-full"
                  onClick={() => {
                    setSelectedItem(item);
                    setRestockOpen(true);
                  }}
                >
                  Restock
                </Button>

                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ✅ RESTOCK DIALOG (SEPARATE, CORRECT) */}
      <Dialog open={restockOpen} onOpenChange={setRestockOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Restock {selectedItem?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <Input
              placeholder="Amount to add"
              type="number"
              value={restockForm.amount}
              onChange={(e) =>
                setRestockForm({ ...restockForm, amount: e.target.value })
              }
            />

            <Input
              placeholder="Reason (e.g. delivery, restock, adjustment)"
              value={restockForm.reason}
              onChange={(e) =>
                setRestockForm({ ...restockForm, reason: e.target.value })
              }
            />
          </div>

          <DialogFooter>
            <Button onClick={handleRestock}>Confirm Restock</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}