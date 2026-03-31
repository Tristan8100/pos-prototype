"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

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

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0)
    return <Badge variant="destructive">Out of Stock</Badge>;
  if (stock < 50)
    return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border border-yellow-300">Low Stock</Badge>;
  return <Badge variant="secondary" className="bg-green-100 text-green-800 border border-green-300">In Stock</Badge>;
}

export default function InventoryPage() {
  const [items, setItems] = useState<Ingredient[]>(initialInventory);

  const [open, setOpen] = useState(false);
  const [restockOpen, setRestockOpen] = useState(false);

  const [editing, setEditing] = useState<Ingredient | null>(null);
  const [selectedItem, setSelectedItem] = useState<Ingredient | null>(null);

  const [form, setForm] = useState({ name: "", image: "" });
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
          stock: 0,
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

  const totalItems = items.length;
  const outOfStock = items.filter((i) => i.stock === 0).length;
  const lowStock = items.filter((i) => i.stock > 0 && i.stock < 50).length;

  return (
    <div className="min-h-screen bg-muted/40 font-sans">
      {/* Top Bar */}
      <div className="bg-background border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={() => { setEditing(null); setForm({ name: "", image: "" }); }}>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Ingredient
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Ingredient" : "New Ingredient"}</DialogTitle>
            </DialogHeader>
            <Separator />
            <div className="space-y-3 py-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Ingredient Name</label>
                <Input
                  placeholder="e.g. Coffee Beans"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Image URL</label>
                <Input
                  placeholder="https://..."
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit}>{editing ? "Save Changes" : "Create"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="px-6 py-5 space-y-5 max-w-7xl mx-auto">

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="border border-border shadow-none">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Total Items</p>
              <p className="text-2xl font-bold text-foreground">{totalItems}</p>
            </CardContent>
          </Card>
          <Card className="border shadow-none">
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-widest mb-1 font-medium">Low Stock</p>
              <p className="text-2xl font-bold">{lowStock}</p>
            </CardContent>
          </Card>
          <Card className="border shadow-none">
            <CardContent className="p-4">
              <p className="text-xs uppercase tracking-widest mb-1 font-medium">Out of Stock</p>
              <p className="text-2xl font-bold">{outOfStock}</p>
            </CardContent>
          </Card>
        </div>

        {/* Section Label */}
        <div className="flex items-center gap-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Ingredients</p>
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">{items.length} items</span>
        </div>

        {/* Ingredient Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((item) => (
            <Card key={item.id} className="border border-border shadow-none overflow-hidden hover:border-primary/40 transition-colors">
              {/* Image */}
              <div className="relative w-full h-36 bg-muted overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {/* Stock badge overlay */}
                <div className="absolute top-2 right-2">
                  <StockBadge stock={item.stock} />
                </div>
              </div>

              <CardContent className="p-3 space-y-3">
                {/* Name + Stock Count */}
                <div>
                  <h2 className="font-semibold text-sm text-foreground leading-tight">{item.name}</h2>
                  <div className="flex items-center gap-1 mt-1">
                    <svg className="w-3 h-3 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4" />
                    </svg>
                    <span className="text-xs text-muted-foreground">{item.stock} units in stock</span>
                  </div>
                </div>

                <Separator />

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs h-8"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    className="text-xs h-8"
                    onClick={() => {
                      setSelectedItem(item);
                      setRestockOpen(true);
                    }}
                  >
                    Restock
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="text-xs h-8"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Restock Dialog */}
      <Dialog open={restockOpen} onOpenChange={setRestockOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Restock — {selectedItem?.name}</DialogTitle>
          </DialogHeader>
          <Separator />
          <div className="py-2 space-y-3">
            {selectedItem && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted border border-border">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-10 h-10 rounded object-cover"
                />
                <div>
                  <p className="text-sm font-medium">{selectedItem.name}</p>
                  <p className="text-xs text-muted-foreground">Current stock: <span className="font-semibold">{selectedItem.stock} units</span></p>
                </div>
              </div>
            )}
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Amount to Add</label>
              <Input
                placeholder="e.g. 50"
                type="number"
                value={restockForm.amount}
                onChange={(e) => setRestockForm({ ...restockForm, amount: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Reason</label>
              <Input
                placeholder="e.g. Delivery, adjustment, restock"
                value={restockForm.reason}
                onChange={(e) => setRestockForm({ ...restockForm, reason: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRestockOpen(false)}>Cancel</Button>
            <Button onClick={handleRestock}>Confirm Restock</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}