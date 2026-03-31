"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

// --- TYPES ---
type Ingredient = { id: number; name: string; stock: number; price: number };
type Product = { id: number; name: string; image: string; basePrice: number; category: string; ingredients: Ingredient[] };
type Addon = { id: number; name: string; stock: number; price: number; quantity: number };
type OrderItem = { product: Product; quantity: number; addons: Addon[]; totalPrice: number; ingredientsUsed: Ingredient[] };
type CashDrawerTransaction = { type: "add" | "remove"; amount: number; reason: string; timestamp: Date };
type Customer = { id: string; name: string; phone: string; email: string };

// --- MOCK DATA ---
const inventory: Ingredient[] = [
  { id: 1, name: "Extra Milk", stock: 200, price: 10 },
  { id: 2, name: "Coffee Syrup", stock: 50, price: 15 },
  { id: 3, name: "Chocolate", stock: 30, price: 20 },
];

const mockCustomers: Customer[] = [
  { id: "C-001", name: "Juan dela Cruz", phone: "09171234567", email: "juan@email.com" },
  { id: "C-002", name: "Maria Santos", phone: "09281234567", email: "maria@email.com" },
  { id: "C-003", name: "Pedro Reyes", phone: "09351234567", email: "pedro@email.com" },
  { id: "C-004", name: "Ana Gonzales", phone: "09461234567", email: "ana@email.com" },
  { id: "C-005", name: "Jose Rizal", phone: "09091234567", email: "jose@email.com" },
];

const initialProducts: Product[] = [
  {
    id: 1, name: "Iced Coffee", category: "coffee",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    basePrice: 120,
    ingredients: [
      { id: 4, name: "Coffee Beans", stock: 100, price: 20 },
      { id: 5, name: "Milk", stock: 200, price: 10 },
    ],
  },
  {
    id: 2, name: "Milk Tea", category: "tea",
    image: "https://images.unsplash.com/photo-1558857563-c0c5b4c9c1c2",
    basePrice: 100,
    ingredients: [
      { id: 6, name: "Tea", stock: 150, price: 15 },
      { id: 5, name: "Milk", stock: 200, price: 10 },
    ],
  },
  {
    id: 3, name: "Caramel Latte", category: "coffee",
    image: "https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9",
    basePrice: 150,
    ingredients: [
      { id: 4, name: "Coffee Beans", stock: 100, price: 20 },
      { id: 5, name: "Milk", stock: 200, price: 10 },
    ],
  },
  {
    id: 4, name: "Matcha Latte", category: "tea",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a",
    basePrice: 130,
    ingredients: [
      { id: 7, name: "Matcha Powder", stock: 80, price: 25 },
      { id: 5, name: "Milk", stock: 200, price: 10 },
    ],
  },
];

const discountOptions = [
  { id: "none", name: "None", rate: 0 },
  { id: "pwd", name: "PWD (20%)", rate: 0.2 },
  { id: "senior", name: "Senior (20%)", rate: 0.2 },
  { id: "promo", name: "Promo (10%)", rate: 0.1 },
];

const categories = ["all", "coffee", "tea"];

export default function POSPage() {
  const [products] = useState<Product[]>(initialProducts);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [openProductDialog, setOpenProductDialog] = useState(false);

  const [quantity, setQuantity] = useState(1);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [ingredientsUsed, setIngredientsUsed] = useState<Ingredient[]>([]);
  const [selectedDiscount, setSelectedDiscount] = useState(discountOptions[0]);

  // Customer
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState("");
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);

  // Cash drawer
  const [cashDrawer, setCashDrawer] = useState<{ currentCash: number; history: CashDrawerTransaction[] }>({
    currentCash: 1000,
    history: [],
  });
  const [openCashDialog, setOpenCashDialog] = useState(false);
  const [cashAmount, setCashAmount] = useState(0);
  const [cashReason, setCashReason] = useState("");

  // Payment flow
  const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
  const [cashTendered, setCashTendered] = useState<number | "">("");

  // Product search/filter
  const [productSearch, setProductSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase());
      const matchesCategory = categoryFilter === "all" || p.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, productSearch, categoryFilter]);

  const filteredCustomers = useMemo(() => {
    if (!customerSearch.trim()) return [];
    const q = customerSearch.toLowerCase();
    return mockCustomers.filter(
      c => c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.id.toLowerCase().includes(q)
    );
  }, [customerSearch]);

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

  const completeTransaction = () => {
    if (orderItems.length === 0) return alert("No items in order!");
    setCashTendered("");
    setOpenPaymentDialog(true);
  };

  const confirmPayment = () => {
    const tendered = Number(cashTendered);
    if (!cashTendered || tendered < discountedTotal) return alert("Cash received is less than the total!");
    const change = tendered - discountedTotal;

    setCashDrawer(prev => ({
      currentCash: prev.currentCash + tendered - change,
      history: [
        ...prev.history,
        { type: "add", amount: tendered, reason: `Sale${selectedCustomer ? ` — ${selectedCustomer.name}` : ""}`, timestamp: new Date() },
        ...(change > 0 ? [{ type: "remove" as const, amount: change, reason: "Change given", timestamp: new Date() }] : []),
      ],
    }));

    // Print receipt as alert
    const now = new Date();
    const lines = [
      "============================",
      "         RECEIPT",
      "============================",
      `Date : ${now.toLocaleDateString()}`,
      `Time : ${now.toLocaleTimeString()}`,
      "----------------------------",
      ...(selectedCustomer ? [
        `Customer  : ${selectedCustomer.name}`,
        `ID        : ${selectedCustomer.id}`,
        `Phone     : ${selectedCustomer.phone}`,
        `Email     : ${selectedCustomer.email}`,
        "----------------------------",
      ] : []),
      ...orderItems.flatMap(item => [
        `${item.product.name} x${item.quantity}`,
        `  Base   : ₱${item.product.basePrice} x${item.quantity}`,
        ...item.addons.map(a => `  + ${a.name} x${a.quantity} : ₱${a.price * a.quantity * item.quantity}`),
        `  Subtotal: ₱${item.totalPrice}`,
      ]),
      "----------------------------",
      `Subtotal  : ₱${grandTotal.toFixed(2)}`,
      ...(selectedDiscount.rate > 0 ? [`Discount  : -₱${(grandTotal * selectedDiscount.rate).toFixed(2)} (${selectedDiscount.name})`] : []),
      `Total     : ₱${discountedTotal.toFixed(2)}`,
      `Cash      : ₱${tendered.toFixed(2)}`,
      `Change    : ₱${change.toFixed(2)}`,
      "============================",
      "      Thank you!",
      "============================",
    ];
    alert(lines.join("\n"));

    setOpenPaymentDialog(false);
    setOrderItems([]);
    setSelectedDiscount(discountOptions[0]);
    setSelectedCustomer(null);
    setCustomerSearch("");
    setCashTendered("");
  };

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

  const addonTotal = addons.reduce((s, a) => s + a.price * a.quantity * quantity, 0);

  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">

      {/* LEFT PANEL — Products */}
      <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">

        {/* Top Bar */}
        <div className="flex items-center gap-3 px-6 py-4 bg-card border-b border-border shrink-0">
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={productSearch}
              onChange={e => setProductSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition"
            />
          </div>
          <div className="flex gap-1 bg-muted border border-border rounded-lg p-1 shrink-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition ${
                  categoryFilter === cat ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-muted-foreground text-sm shrink-0">{filteredProducts.length} items</span>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <div className="text-5xl mb-3">☕</div>
              <div className="text-sm">No products found</div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 auto-rows-max">
              {filteredProducts.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleOpenProduct(p)}
                  className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/60 hover:shadow-md transition-all duration-200 text-left"
                >
                  <div className="relative w-full h-36 overflow-hidden shrink-0">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full capitalize">
                      {p.category}
                    </span>
                  </div>
                  <div className="p-3 space-y-1">
                    <h3 className="font-semibold text-sm text-foreground leading-tight">{p.name}</h3>
                    <p className="text-primary font-bold text-base">₱{p.basePrice}</p>
                    <p className="text-muted-foreground text-[11px]">{p.ingredients.length} ingredient{p.ingredients.length !== 1 ? "s" : ""}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL — Order Sidebar */}
      <div className="flex flex-col h-full w-80 bg-card border-l border-border shrink-0">

        {/* Header */}
        <div className="px-5 py-4 border-b border-border flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-bold text-lg text-foreground">Current Order</h2>
            <p className="text-muted-foreground text-xs">{orderItems.length} item{orderItems.length !== 1 ? "s" : ""}</p>
          </div>
          <button
            onClick={() => setOpenCashDialog(true)}
            className="flex items-center gap-2 bg-muted hover:bg-accent border border-border rounded-lg px-3 py-2 text-xs transition"
          >
            <span>💵</span>
            <span className="font-semibold text-foreground">₱{cashDrawer.currentCash.toFixed(2)}</span>
          </button>
        </div>

        {/* Customer Search */}
        <div className="px-5 py-3 border-b border-border shrink-0">
          <label className="text-xs text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Customer</label>
          {selectedCustomer ? (
            <div className="flex items-center justify-between bg-muted border border-border rounded-lg px-3 py-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{selectedCustomer.name}</p>
                <p className="text-xs text-muted-foreground">{selectedCustomer.id} · {selectedCustomer.phone}</p>
              </div>
              <button
                onClick={() => { setSelectedCustomer(null); setCustomerSearch(""); }}
                className="ml-2 shrink-0 text-muted-foreground hover:text-foreground text-xs transition"
              >
                ✕
              </button>
            </div>
          ) : (
            <div className="relative">
              <input
                type="text"
                placeholder="Search name, phone, ID..."
                value={customerSearch}
                onChange={e => { setCustomerSearch(e.target.value); setShowCustomerDropdown(true); }}
                onFocus={() => setShowCustomerDropdown(true)}
                onBlur={() => setTimeout(() => setShowCustomerDropdown(false), 150)}
                className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition"
              />
              {showCustomerDropdown && filteredCustomers.length > 0 && (
                <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg overflow-hidden">
                  {filteredCustomers.map(c => (
                    <button
                      key={c.id}
                      onMouseDown={() => { setSelectedCustomer(c); setCustomerSearch(""); setShowCustomerDropdown(false); }}
                      className="w-full flex flex-col px-3 py-2 text-left hover:bg-accent transition"
                    >
                      <span className="text-sm font-semibold text-foreground">{c.name}</span>
                      <span className="text-xs text-muted-foreground">{c.id} · {c.phone}</span>
                    </button>
                  ))}
                </div>
              )}
              {showCustomerDropdown && customerSearch.trim() && filteredCustomers.length === 0 && (
                <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg px-3 py-2">
                  <p className="text-xs text-muted-foreground">No customers found</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Discount */}
        <div className="px-5 py-3 border-b border-border shrink-0">
          <label className="text-xs text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Discount</label>
          <select
            value={selectedDiscount.id}
            onChange={e => setSelectedDiscount(discountOptions.find(d => d.id === e.target.value) || discountOptions[0])}
            className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:border-primary transition"
          >
            {discountOptions.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>

        {/* Order Items */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3 min-h-0">
          {orderItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-12">
              <div className="text-4xl mb-2">🧾</div>
              <div className="text-sm">Order is empty</div>
              <div className="text-xs mt-1">Tap a product to add</div>
            </div>
          ) : (
            orderItems.map((item, idx) => (
              <div key={idx} className="bg-muted border border-border rounded-xl p-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">{item.product.name}</p>
                    <p className="text-muted-foreground text-xs">×{item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-primary font-bold text-sm">₱{item.totalPrice}</span>
                    <button
                      onClick={() => removeOrderItem(idx)}
                      className="w-6 h-6 rounded-full bg-destructive/20 hover:bg-destructive/30 text-destructive text-xs flex items-center justify-center transition"
                    >✕</button>
                  </div>
                </div>
                {item.addons.length > 0 && (
                  <div className="space-y-0.5 pt-1 border-t border-border">
                    {item.addons.map(a => (
                      <p key={a.id} className="text-xs text-muted-foreground">
                        + {a.name} ×{a.quantity} <span className="opacity-60">₱{a.price * a.quantity * item.quantity}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Summary & Checkout */}
        <div className="px-5 py-4 border-t border-border space-y-3 shrink-0">
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>₱{grandTotal.toFixed(2)}</span>
            </div>
            {selectedDiscount.rate > 0 && (
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Discount ({selectedDiscount.name})</span>
                <span>-₱{(grandTotal * selectedDiscount.rate).toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-lg pt-1 border-t border-border">
              <span className="text-foreground">Total</span>
              <span className="text-primary">₱{discountedTotal.toFixed(2)}</span>
            </div>
          </div>
          <Button onClick={completeTransaction} disabled={orderItems.length === 0} className="w-full">
            Complete Transaction
          </Button>
        </div>
      </div>

      {/* PRODUCT DIALOG */}
      <Dialog open={openProductDialog} onOpenChange={setOpenProductDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedProduct?.name}</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-44 object-cover rounded-xl" />
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Quantity</span>
                <div className="flex items-center border border-border rounded-lg overflow-hidden bg-muted">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-accent transition text-lg leading-none">−</button>
                  <span className="w-8 text-center font-semibold text-foreground text-sm">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-accent transition text-lg leading-none">+</button>
                </div>
                <span className="ml-auto text-primary font-bold">₱{selectedProduct.basePrice * quantity}</span>
              </div>
              <div className="bg-muted border border-border rounded-xl p-3 space-y-2">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Add-ons</h3>
                {addons.map(addon => (
                  <div key={addon.id} className="flex items-center gap-3">
                    <input type="checkbox" id={`addon-${addon.id}`} checked={addon.quantity > 0} onChange={() => updateAddonQuantity(addon.id, addon.quantity > 0 ? 0 : 1)} className="accent-primary" />
                    <label htmlFor={`addon-${addon.id}`} className="text-sm flex-1 cursor-pointer text-foreground">
                      {addon.name}<span className="text-muted-foreground ml-1 text-xs">+₱{addon.price}</span>
                    </label>
                    {addon.quantity > 0 && (
                      <Input type="number" min={1} value={addon.quantity} onChange={e => updateAddonQuantity(addon.id, Number(e.target.value))} className="w-16 h-8 text-xs" />
                    )}
                  </div>
                ))}
              </div>
              <div className="bg-muted border border-border rounded-xl p-3 space-y-2">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Ingredients</h3>
                {ingredientsUsed.map(ing => (
                  <div key={ing.id} className="flex items-center justify-between gap-3">
                    <span className="text-sm text-foreground flex-1">{ing.name}</span>
                    <span className="text-xs text-muted-foreground">stock:</span>
                    <Input type="number" min={0} value={ing.stock} onChange={e => updateIngredientStock(ing.id, Number(e.target.value))} className="w-16 h-8 text-xs" />
                  </div>
                ))}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={addToOrder} className="w-full">
              Add to Order — ₱{selectedProduct ? selectedProduct.basePrice * quantity + addonTotal : 0}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* PAYMENT DIALOG */}
      <Dialog open={openPaymentDialog} onOpenChange={setOpenPaymentDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Collect Payment</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Customer badge if selected */}
            {selectedCustomer && (
              <div className="bg-muted border border-border rounded-xl px-3 py-2 flex items-center gap-2">
                <span className="text-lg">👤</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{selectedCustomer.name}</p>
                  <p className="text-xs text-muted-foreground">{selectedCustomer.id} · {selectedCustomer.phone}</p>
                </div>
              </div>
            )}

            {/* Order summary */}
            <div className="bg-muted border border-border rounded-xl p-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₱{grandTotal.toFixed(2)}</span>
              </div>
              {selectedDiscount.rate > 0 && (
                <div className="flex justify-between text-muted-foreground text-xs">
                  <span>Discount ({selectedDiscount.name})</span>
                  <span>-₱{(grandTotal * selectedDiscount.rate).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base pt-1 border-t border-border">
                <span>Amount Due</span>
                <span className="text-primary">₱{discountedTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Quick cash buttons */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2">Quick Cash</p>
              <div className="grid grid-cols-3 gap-2">
                {[50, 100, 200, 500, 1000].map(bill => (
                  <button
                    key={bill}
                    onClick={() => setCashTendered(bill >= discountedTotal ? bill : Math.ceil(discountedTotal / bill) * bill)}
                    className="py-2 text-sm font-semibold border border-border rounded-lg bg-muted hover:bg-accent transition"
                  >
                    ₱{bill}
                  </button>
                ))}
                <button
                  onClick={() => setCashTendered(discountedTotal)}
                  className="py-2 text-sm font-semibold border border-primary/40 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition"
                >
                  Exact
                </button>
              </div>
            </div>

            {/* Cash received input */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2">Cash Received</p>
              <Input
                type="number"
                min={discountedTotal}
                placeholder={`Min. ₱${discountedTotal.toFixed(2)}`}
                value={cashTendered}
                onChange={e => setCashTendered(e.target.value === "" ? "" : Number(e.target.value))}
                className="text-lg font-bold"
                autoFocus
              />
            </div>

            {/* Change due */}
            <div className={`rounded-xl p-4 text-center border transition ${Number(cashTendered) >= discountedTotal ? "bg-muted border-border" : "bg-muted border-border opacity-40"}`}>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Change Due</p>
              <p className="text-3xl font-bold text-primary">
                ₱{cashTendered !== "" && Number(cashTendered) >= discountedTotal
                  ? (Number(cashTendered) - discountedTotal).toFixed(2)
                  : "—"}
              </p>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setOpenPaymentDialog(false)}>Cancel</Button>
            <Button
              onClick={confirmPayment}
              disabled={cashTendered === "" || Number(cashTendered) < discountedTotal}
              className="flex-1"
            >
              Confirm & Print Receipt
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* CASH DRAWER DIALOG */}
      <Dialog open={openCashDialog} onOpenChange={setOpenCashDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Cash Drawer</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-muted border border-border rounded-xl p-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Current Balance</p>
              <p className="text-3xl font-bold text-primary">₱{cashDrawer.currentCash.toFixed(2)}</p>
            </div>
            <div className="space-y-2">
              <Input type="number" min={0} placeholder="Amount" value={cashAmount || ""} onChange={e => setCashAmount(Number(e.target.value))} />
              <Input type="text" placeholder="Reason (optional)" value={cashReason} onChange={e => setCashReason(e.target.value)} />
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleCashAdjust("add")} className="flex-1">+ Add Cash</Button>
                <Button variant="destructive" onClick={() => handleCashAdjust("remove")} className="flex-1">− Remove Cash</Button>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Transaction History</h3>
              <div className="max-h-40 overflow-y-auto space-y-1">
                {cashDrawer.history.length === 0 ? (
                  <p className="text-xs text-muted-foreground text-center py-4">No transactions yet</p>
                ) : (
                  [...cashDrawer.history].reverse().map((tx, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs py-1.5 border-b border-border">
                      <span className="text-muted-foreground">{tx.timestamp.toLocaleTimeString()}</span>
                      <span className="text-muted-foreground truncate mx-2 max-w-[100px]">{tx.reason}</span>
                      <span className={tx.type === "add" ? "text-primary font-semibold" : "text-destructive font-semibold"}>
                        {tx.type === "add" ? "+" : "−"}₱{tx.amount.toFixed(2)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}