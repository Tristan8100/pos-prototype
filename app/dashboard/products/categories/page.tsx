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
import { Badge } from "@/components/ui/badge";

// TYPE

type Category = {
  id: number;
  name: string;
};

// MOCK DATA
const initialCategories: Category[] = [
  { id: 1, name: "Coffee" },
  { id: 2, name: "Milk Tea" },
  { id: 3, name: "Non-Coffee" },
];

// MOCK PRODUCTS (for counting)
const mockProducts = [
  { id: 1, categoryId: 1 },
  { id: 2, categoryId: 1 },
  { id: 3, categoryId: 2 },
  { id: 4, categoryId: 2 },
  { id: 5, categoryId: 2 },
];

export default function CategoryPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const [form, setForm] = useState({ name: "" });

  const getProductCount = (categoryId: number) => {
    return mockProducts.filter((p) => p.categoryId === categoryId).length;
  };

  const handleSubmit = () => {
    if (!form.name) return;

    if (editing) {
      setCategories((prev) =>
        prev.map((c) => (c.id === editing.id ? { ...c, name: form.name } : c))
      );
    } else {
      setCategories((prev) => [
        ...prev,
        { id: Date.now(), name: form.name },
      ]);
    }

    setOpen(false);
    setEditing(null);
    setForm({ name: "" });
  };

  const handleEdit = (category: Category) => {
    setEditing(category);
    setForm({ name: category.name });
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Categories</h1>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditing(null)}>Add Category</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit Category" : "Create Category"}
              </DialogTitle>
            </DialogHeader>

            <Input
              placeholder="Category Name"
              value={form.name}
              onChange={(e) => setForm({ name: e.target.value })}
            />

            <DialogFooter>
              <Button onClick={handleSubmit}>
                {editing ? "Save Changes" : "Create"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((category) => (
          <Card key={category.id} className="rounded-2xl shadow hover:shadow-md transition">
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">{category.name}</span>
                <Badge variant="secondary">
                  {getProductCount(category.id)} products
                </Badge>
              </div>

              <div className="gap-2 pt-2">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handleEdit(category)}
                >
                  Edit
                </Button>

                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => handleDelete(category.id)}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}