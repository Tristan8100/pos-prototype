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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// TYPES (Unchanged)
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

const categories: Category[] = [
  { id: 1, name: "Coffee" },
  { id: 2, name: "Milk Tea" },
  { id: 3, name: "Non-Coffee" },
];

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Signature Iced Coffee",
    image: "https://images.unsplash.com/photo-1517701550737-265d077d5aa4?q=80&w=800&auto=format&fit=crop",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 10, stock: 100 },
      { id: 2, name: "Milk", required_amount: 50, stock: 200 },
    ],
  },
  {
    id: 2,
    name: "Classic Pearl Milk Tea",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop",
    categoryId: 2,
    ingredients: [
      { id: 3, name: "Black Tea Leaves", required_amount: 15, stock: 300 },
      { id: 2, name: "Milk", required_amount: 60, stock: 200 },
      { id: 4, name: "Tapioca Pearls", required_amount: 30, stock: 150 },
    ],
  },
  {
    id: 3,
    name: "Ceremonial Matcha",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=800&auto=format&fit=crop",
    categoryId: 3,
    ingredients: [
      { id: 5, name: "Matcha Powder", required_amount: 5, stock: 80 },
      { id: 2, name: "Milk", required_amount: 70, stock: 200 },
    ],
  },
  {
    id: 4,
    name: "Caramel Macchiato",
    image: "https://images.unsplash.com/photo-1485808191679-5f624d2ff761?q=80&w=800&auto=format&fit=crop",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 12, stock: 100 },
      { id: 7, name: "Caramel Sauce", required_amount: 15, stock: 45 },
    ],
  },
  {
    id: 5,
    name: "Taro Slush",
    image: "https://images.unsplash.com/photo-1596797038530-2c39fa812479?q=80&w=800&auto=format&fit=crop",
    categoryId: 2,
    ingredients: [
      { id: 8, name: "Taro Powder", required_amount: 20, stock: 120 },
      { id: 2, name: "Milk", required_amount: 50, stock: 200 },
    ],
  },
  {
    id: 6,
    name: "Strawberry Fizz",
    image: "https://images.unsplash.com/photo-1543644009-1d40710ba2d1?q=80&w=800&auto=format&fit=crop",
    categoryId: 3,
    ingredients: [
      { id: 9, name: "Strawberries", required_amount: 100, stock: 1000 },
      { id: 10, name: "Soda Water", required_amount: 200, stock: 500 },
    ],
  },
  {
    id: 7,
    name: "Dark Espresso",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop",
    categoryId: 1,
    ingredients: [
      { id: 1, name: "Coffee Beans", required_amount: 18, stock: 100 },
    ],
  },
  {
    id: 8,
    name: "Thai Green Tea",
    image: "https://images.unsplash.com/photo-1621263764491-7278ef930663?q=80&w=800&auto=format&fit=crop",
    categoryId: 2,
    ingredients: [
      { id: 11, name: "Thai Tea Mix", required_amount: 15, stock: 250 },
      { id: 2, name: "Milk", required_amount: 60, stock: 200 },
    ],
  }
];

export default function ProductUI() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const [form, setForm] = useState({
    name: "",
    image: "",
    categoryId: 1,
    ingredients: [] as Ingredient[],
  });

  const [ingredientForm, setIngredientForm] = useState({
    name: "",
    required_amount: "",
    stock: "",
  });

  // LOGIC (Unchanged)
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
      setProducts((prev) => [...prev, { id: Date.now(), ...form }]);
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

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.categoryId === Number(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const getCategoryName = (id: number) =>
    categories.find((c) => c.id === id)?.name || "Unknown";

  return (
    <div className="min-h-screen bg-muted/40 font-sans">
      {/* Top Bar */}
      <div className="bg-background border-b border-border px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <h1 className="text-xl font-bold tracking-tight">Drink Menu</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={() => { setEditingProduct(null); setForm({ name: "", image: "", categoryId: 1, ingredients: [] }); }}>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Drink
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>{editingProduct ? "Edit Drink" : "Create Drink"}</DialogTitle>
            </DialogHeader>
            <Separator />
            
            <div className="flex-1 overflow-y-auto py-4 space-y-6 px-1">
              {/* Basic Info */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Drink Name</label>
                    <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Iced Latte" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Category</label>
                    <Select value={String(form.categoryId)} onValueChange={(val) => setForm({ ...form, categoryId: Number(val) })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {categories.map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Image URL</label>
                  <Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
                </div>
              </div>

              {/* Recipe Builder */}
              <div className="rounded-xl border bg-muted/30 p-4 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recipe Ingredients</h3>
                <div className="grid grid-cols-3 gap-2">
                  <Input placeholder="Name" value={ingredientForm.name} onChange={(e) => setIngredientForm({ ...ingredientForm, name: e.target.value })} />
                  <Input type="number" placeholder="Req. Amt" value={ingredientForm.required_amount} onChange={(e) => setIngredientForm({ ...ingredientForm, required_amount: e.target.value })} />
                  <Input type="number" placeholder="Stock" value={ingredientForm.stock} onChange={(e) => setIngredientForm({ ...ingredientForm, stock: e.target.value })} />
                </div>
                <Button variant="secondary" className="w-full text-xs h-8" onClick={addIngredient}>Add to Recipe</Button>

                <div className="space-y-2 mt-4">
                  {form.ingredients.map((ing) => (
                    <div key={ing.id} className="flex justify-between items-center bg-background border rounded-md px-3 py-2 text-xs">
                      <span className="font-medium">{ing.name}</span>
                      <span className="text-muted-foreground">Req: {ing.required_amount} | Stock: {ing.stock}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter className="bg-muted/10 pt-4">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit}>{editingProduct ? "Save Changes" : "Create Drink"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="px-6 py-5 space-y-6 max-w-7xl mx-auto">
        {/* Filters & Stats Header */}
        <div className="flex flex-col md:flex-row gap-4 items-end justify-between">
          <div className="flex flex-1 gap-3 w-full max-w-md">
            <div className="relative flex-1">
              <svg className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <Input placeholder="Search drinks..." className="pl-9 bg-background shadow-none border-border" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[160px] bg-background shadow-none"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex gap-4 text-right">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Total Items</p>
              <p className="text-xl font-bold">{filteredProducts.length}</p>
            </div>
          </div>
        </div>

        {/* Drink Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="border border-border shadow-none overflow-hidden hover:border-primary/40 transition-all group">
              <div className="relative h-44 bg-muted overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                <Badge className="absolute top-2 left-2 bg-background/80 backdrop-blur-md text-foreground border-none hover:bg-background/90" variant="secondary">
                  {getCategoryName(product.categoryId)}
                </Badge>
              </div>

              <CardContent className="p-4 space-y-4">
                <div>
                  <h2 className="font-bold text-base leading-tight">{product.name}</h2>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Recipe</p>
                  <div className="space-y-1.5">
                    {product.ingredients.map((ing) => (
                      <div key={ing.id} className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{ing.name}</span>
                        <span className={`font-medium ${ing.stock < ing.required_amount ? 'text-destructive' : 'text-foreground'}`}>
                          {ing.required_amount} unit
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <Button variant="outline" size="sm" className="w-full h-8 text-xs font-medium" onClick={() => handleEdit(product)}>
                  Edit Product
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}