"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

// TYPES
type Ingredient = { id: number; name: string; stock: number; price: number };
type Product = { id: number; name: string; image: string; basePrice: number; ingredients: Ingredient[] };
type Addon = { id: number; name: string; stock: number; price: number; quantity: number };
type OrderItem = { product: Product; quantity: number; addons: Addon[]; totalPrice: number; ingredientsUsed: Ingredient[] };
type CashDrawerTransaction = { type: "add" | "remove"; amount: number; reason: string; timestamp: Date };

// MOCK DATA
const inventory: Ingredient[] = [
  { id: 1, name: "Extra Milk", stock: 200, price: 10 },
  { id: 2, name: "Coffee Syrup", stock: 50, price: 15 },
  { id: 3, name: "Chocolate", stock: 30, price: 20 },
];

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Iced Coffee",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    basePrice: 120,
    ingredients: [
      { id: 4, name: "Coffee Beans", stock: 100, price: 20 },
      { id: 5, name: "Milk", stock: 200, price: 10 },
    ],
  },
  {
    id: 2,
    name: "Milk Tea",
    image: "https://images.unsplash.com/photo-1558857563-c0c5b4c9c1c2",
    basePrice: 100,
    ingredients: [
      { id: 6, name: "Tea", stock: 150, price: 15 },
      { id: 5, name: "Milk", stock: 200, price: 10 },
    ],
  },
];

const discountOptions = [
  { id: "none", name: "None", rate: 0 },
  { id: "pwd", name: "PWD", rate: 0.2 },
  { id: "senior", name: "Senior", rate: 0.2 },
  { id: "promo", name: "Promo", rate: 0.1 },
];

export default function TransactionsPage() {
  // --- State ---
  const [products] = useState<Product[]>(initialProducts);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [openProductDialog, setOpenProductDialog] = useState(false);

  const [quantity, setQuantity] = useState(1);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [ingredientsUsed, setIngredientsUsed] = useState<Ingredient[]>([]);
  const [selectedDiscount, setSelectedDiscount] = useState(discountOptions[0]);

  // --- Cash Drawer State ---
  const [cashDrawer, setCashDrawer] = useState<{ currentCash: number; history: CashDrawerTransaction[] }>({
    currentCash: 1000, // initial opening amount
    history: [],
  });
  const [openCashDialog, setOpenCashDialog] = useState(false);
  const [cashAmount, setCashAmount] = useState(0);
  const [cashReason, setCashReason] = useState("");

  // --- Product Dialog ---
  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setAddons(inventory.map(a => ({ ...a, quantity: 0 })));
    setIngredientsUsed(product.ingredients.map(i => ({ ...i })));
    setOpenProductDialog(true);
  };

  const updateAddonQuantity = (id: number, qty: number) => {
    setAddons(prev => prev.map(a => (a.id === id ? { ...a, quantity: qty } : a)));
  };

  const updateIngredientStock = (id: number, stock: number) => {
    setIngredientsUsed(prev => prev.map(i => (i.id === id ? { ...i, stock } : i)));
  };

  const addToOrder = () => {
    if (!selectedProduct) return;
    const totalPrice =
      selectedProduct.basePrice * quantity +
      addons.reduce((sum, a) => sum + a.price * a.quantity * quantity, 0);

    setOrderItems(prev => [
      ...prev,
      { product: selectedProduct, quantity, addons: addons.filter(a => a.quantity > 0), totalPrice, ingredientsUsed },
    ]);
    setOpenProductDialog(false);
  };

  const removeOrderItem = (index: number) => setOrderItems(prev => prev.filter((_, i) => i !== index));

  const grandTotal = orderItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const discountedTotal = grandTotal * (1 - selectedDiscount.rate);

  // --- Finalize Transaction ---
  const completeTransaction = () => {
    if (orderItems.length === 0) return alert("No items in order!");

    // Update cash drawer automatically (cash payment assumed)
    setCashDrawer(prev => ({
      currentCash: prev.currentCash + discountedTotal,
      history: [...prev.history, { type: "add", amount: discountedTotal, reason: "Sale", timestamp: new Date() }],
    }));

    let receipt = "===== RECEIPT =====\n";
    orderItems.forEach(item => {
      receipt += `${item.product.name} x${item.quantity} = ₱${item.totalPrice}\n`;
      item.addons.forEach(a => {
        receipt += `  + ${a.name} x${a.quantity} = ₱${a.price * a.quantity * item.quantity}\n`;
      });
    });
    receipt += `------------------\nSubtotal: ₱${grandTotal}\nDiscount: -₱${(grandTotal * selectedDiscount.rate).toFixed(2)}\n`;
    receipt += `Total: ₱${discountedTotal.toFixed(2)}\n==================`;
    alert(receipt);

    setOrderItems([]);
    setSelectedDiscount(discountOptions[0]);
  };

  // --- Cash Drawer Adjustments ---
  const handleCashAdjust = (type: "add" | "remove") => {
    if (cashAmount <= 0) return alert("Enter a valid amount!");
    setCashDrawer(prev => ({
      currentCash: type === "add" ? prev.currentCash + cashAmount : prev.currentCash - cashAmount,
      history: [...prev.history, { type, amount: cashAmount, reason: cashReason || "Manual", timestamp: new Date() }],
    }));
    setCashAmount(0);
    setCashReason("");
    setOpenCashDialog(false);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen p-6 gap-6">
      {/* Products Grid */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 overflow-y-auto">
        {products.map(p => (
          <Card key={p.id} className="rounded-2xl shadow cursor-pointer" onClick={() => handleOpenProduct(p)}>
            <CardContent className="p-4 space-y-2">
              <img src={p.image} alt={p.name} className="w-full h-32 object-cover rounded-xl" />
              <h2 className="text-lg font-semibold">{p.name}</h2>
              <p className="text-sm">Base Price: ₱{p.basePrice}</p>
              <p className="text-sm">Ingredients:</p>
              {p.ingredients.map(i => <p key={i.id} className="text-xs">• {i.name} — stock: {i.stock}</p>)}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sidebar */}
      <div className="w-full md:w-1/3 border rounded-xl p-4 space-y-4 flex flex-col">
        <h2 className="text-xl font-bold">Current Order</h2>
        <Button onClick={() => setOpenCashDialog(true)}>Cash Drawer: ₱{cashDrawer.currentCash}</Button>

        <label className="flex items-center gap-2">
          Discount:
          <select value={selectedDiscount.id} onChange={e => setSelectedDiscount(discountOptions.find(d => d.id === e.target.value) || discountOptions[0])} className="ml-2 border rounded p-1">
            {discountOptions.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </label>

        <div className="flex-1 overflow-y-auto">
          {orderItems.length === 0 && <p>No items added yet.</p>}
          {orderItems.map((item, idx) => (
            <div key={idx} className="border p-2 rounded-lg space-y-1">
              <div className="flex justify-between items-center">
                <span className="font-semibold">{item.product.name}</span>
                <Button variant="destructive" size="sm" onClick={() => removeOrderItem(idx)}>Remove</Button>
              </div>
              <p>Quantity: {item.quantity}</p>
              <p>Add-ons:</p>
              {item.addons.length === 0 && <p className="text-sm">None</p>}
              {item.addons.map(a => <p key={a.id} className="text-sm">{a.name} × {a.quantity} = ₱{a.price * a.quantity * item.quantity}</p>)}
              <p>Total: ₱{item.totalPrice}</p>
            </div>
          ))}
        </div>

        {orderItems.length > 0 && (
          <div className="flex flex-col gap-1 font-bold text-lg">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₱{grandTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount ({selectedDiscount.name}):</span>
              <span>-₱{(grandTotal * selectedDiscount.rate).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Total:</span>
              <span>₱{discountedTotal.toFixed(2)}</span>
            </div>
            <Button onClick={completeTransaction}>Complete Transaction</Button>
          </div>
        )}
      </div>

      {/* Product Dialog */}
      <Dialog open={openProductDialog} onOpenChange={setOpenProductDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{selectedProduct?.name}</DialogTitle></DialogHeader>
          {selectedProduct && (
            <div className="space-y-3">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-40 object-cover rounded-xl" />
              <div className="flex items-center gap-2">
                <span>Quantity:</span>
                <Input type="number" min={1} value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="w-20" />
              </div>

              {/* Add-ons */}
              <div className="border rounded-xl p-3 space-y-2">
                <h3 className="font-semibold">Add-ons (affects total)</h3>
                {addons.map(addon => (
                  <div key={addon.id} className="flex items-center gap-2">
                    <input type="checkbox" checked={addon.quantity > 0} onChange={() => updateAddonQuantity(addon.id, addon.quantity > 0 ? 0 : 1)} />
                    <span>{addon.name} (₱{addon.price})</span>
                    {addon.quantity > 0 && <Input type="number" min={1} value={addon.quantity} onChange={e => updateAddonQuantity(addon.id, Number(e.target.value))} className="w-20" />}
                  </div>
                ))}
              </div>

              {/* Ingredients */}
              <div className="border rounded-xl p-3 space-y-2">
                <h3 className="font-semibold">Modify Ingredients (no price added)</h3>
                {ingredientsUsed.map(ing => (
                  <div key={ing.id} className="flex items-center gap-2">
                    <span>{ing.name} (stock: {ing.stock})</span>
                    <Input type="number" min={0} value={ing.stock} onChange={e => updateIngredientStock(ing.id, Number(e.target.value))} className="w-20" />
                  </div>
                ))}
              </div>
            </div>
          )}
          <DialogFooter><Button onClick={addToOrder}>Add to Order</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cash Drawer Dialog */}
      <Dialog open={openCashDialog} onOpenChange={setOpenCashDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>Cash Drawer Adjustment</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <p>Current Cash: ₱{cashDrawer.currentCash}</p>
            <Input type="number" min={0} placeholder="Amount" value={cashAmount} onChange={e => setCashAmount(Number(e.target.value))} />
            <Input type="text" placeholder="Reason" value={cashReason} onChange={e => setCashReason(e.target.value)} />
            <div className="flex gap-2">
              <Button onClick={() => handleCashAdjust("add")}>Add Cash</Button>
              <Button onClick={() => handleCashAdjust("remove")}>Remove Cash</Button>
            </div>
            <div className="mt-3">
              <h3 className="font-semibold">History</h3>
              <div className="max-h-40 overflow-y-auto border p-2 rounded">
                {cashDrawer.history.map((tx, idx) => (
                  <p key={idx} className="text-sm">{tx.timestamp.toLocaleString()} - {tx.type === "add" ? "+" : "-"}₱{tx.amount} ({tx.reason})</p>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}