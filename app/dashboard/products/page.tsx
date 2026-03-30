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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// TYPES

type Ingredient = {
  id: number;
  name: string;
  required_amount: number;
  stock: number;
};

type Category = {
  id: number;
  name: string;
};

type Product = {
  id: number;
  name: string;
  image: string;
  categoryId: number;
  ingredients: Ingredient[];
};

// MOCK CATEGORIES
const categories: Category[] = [
  { id: 1, name: "Coffee" },
  { id: 2, name: "Milk Tea" },
  { id: 3, name: "Non-Coffee" },
];

// MOCK PRODUCTS
const initialProducts: Product[] = [
  {
    id: 1,
    name: "Iced Coffee",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 10, stock: 100 },
      { id: 2, name: "Milk", required_amount: 50, stock: 200 },
    ],
  },
  {
    id: 2,
    name: "Milk Tea",
    image: "https://images.unsplash.com/photo-1558857563-c0c5b4c9c1c2",
    categoryId: 2,
    ingredients: [
      { id: 1, name: "Tea", required_amount: 10, stock: 150 },
      { id: 2, name: "Milk", required_amount: 40, stock: 200 },
    ],
  },
  {
    id: 3,
    name: "Cappuccino",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 10, stock: 100 },
      { id: 2, name: "Milk", required_amount: 50, stock: 200 },
    ],
  },
  {
    id: 4,
    name: "Latte",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 10, stock: 100 },
      { id: 2, name: "Milk", required_amount: 50, stock: 200 },
    ],
  },
  {
    id: 5,
    name: "Espresso",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 10, stock: 100 },
      { id: 2, name: "Milk", required_amount: 50, stock: 200 },
    ],
  },
  {
    id: 6,
    name: "Macchiato",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 10, stock: 100 },
      { id: 2, name: "Milk", required_amount: 50, stock: 200 },
    ],
  },
  {
    id: 7,
    name: "Caramel Macchiato",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 10, stock: 100 },
      { id: 2, name: "Milk", required_amount: 50, stock: 200 },
    ],
  },
];

export default function ProductUI() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const [form, setForm] = useState<{
    name: string;
    image: string;
    categoryId: number;
    ingredients: Ingredient[];
  }>({
    name: "",
    image: "",
    categoryId: 1,
    ingredients: [],
  });

  const [ingredientForm, setIngredientForm] = useState({
    name: "",
    required_amount: "",
    stock: "",
  });

  const addIngredient = () => {
    if (!ingredientForm.name) return;

    const newIngredient: Ingredient = {
      id: Date.now(),
      name: ingredientForm.name,
      required_amount: Number(ingredientForm.required_amount),
      stock: Number(ingredientForm.stock),
    };

    setForm((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, newIngredient],
    }));

    setIngredientForm({ name: "", required_amount: "", stock: "" });
  };

  const handleSubmit = () => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? { ...p, ...form } : p))
      );
    } else {
      setProducts((prev) => [
        ...prev,
        { id: Date.now(), ...form },
      ]);
    }

    setOpen(false);
    setEditingProduct(null);
    setForm({ name: "", image: "", categoryId: 1, ingredients: [] });
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setForm(product);
    setOpen(true);
  };

  // FILTERING
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.categoryId === Number(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const getCategoryName = (id: number) =>
    categories.find((c) => c.id === id)?.name || "Unknown";

  return (
    <div className="p-6 space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center">
        <h1 className="text-2xl font-bold">Drink Menu</h1>

        <div className="flex gap-2">
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={String(c.id)}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingProduct(null)}>Add Drink</Button>
            </DialogTrigger>

            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>
                  {editingProduct ? "Edit Drink" : "Create Drink"}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-3">
                <Input
                  placeholder="Drink Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <Input
                  placeholder="Image URL"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />

                <Select
                  value={String(form.categoryId)}
                  onValueChange={(val : string) =>
                    setForm({ ...form, categoryId: Number(val) })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.id} value={String(c.id)}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="border rounded-xl p-3 space-y-2">
                  <h3 className="font-semibold">Add Ingredient</h3>
                  <Input
                    placeholder="Name"
                    value={ingredientForm.name}
                    onChange={(e) =>
                      setIngredientForm({ ...ingredientForm, name: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Required Amount"
                    type="number"
                    value={ingredientForm.required_amount}
                    onChange={(e) =>
                      setIngredientForm({
                        ...ingredientForm,
                        required_amount: e.target.value,
                      })
                    }
                  />
                  <Input
                    placeholder="Stock"
                    type="number"
                    value={ingredientForm.stock}
                    onChange={(e) =>
                      setIngredientForm({
                        ...ingredientForm,
                        stock: e.target.value,
                      })
                    }
                  />
                  <Button type="button" onClick={addIngredient}>
                    Add Ingredient
                  </Button>
                </div>

                <div className="space-y-2">
                  {form.ingredients.map((ing) => (
                    <div key={ing.id} className="text-sm border rounded-lg p-2">
                      {ing.name} — req: {ing.required_amount} / stock: {ing.stock}
                    </div>
                  ))}
                </div>
              </div>

              <DialogFooter>
                <Button onClick={handleSubmit}>
                  {editingProduct ? "Save Changes" : "Create"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="rounded-2xl shadow">
            <CardContent className="p-4 space-y-3">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded-xl"
              />

              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-sm text-muted-foreground">
                {getCategoryName(product.categoryId)}
              </p>

              <div className="space-y-1 text-sm">
                {product.ingredients.map((ing) => (
                  <div key={ing.id}>
                    {ing.name}: {ing.required_amount} / {ing.stock}
                  </div>
                ))}
              </div>

              <Button variant="outline" onClick={() => handleEdit(product)}>
                Edit
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}