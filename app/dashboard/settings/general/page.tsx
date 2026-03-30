"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

// TYPE

type GeneralSettings = {
  companyName: string;
  companyEmail: string;
  logoUrl: string;
};

type ReceiptSettings = {
  headerText: string;
  footerText: string;
  includeDateTime: boolean;
};

type Discount = {
  name: string;
  rate: number;
};

type FinancialSettings = {
  taxRate: number;
  discounts: Discount[];
};

// MOCK DATA
const initialGeneral: GeneralSettings = {
  companyName: "My Coffee Shop",
  companyEmail: "contact@mycoffeeshop.com",
  logoUrl: "https://picsum.photos/600/150",
};

const initialReceipt: ReceiptSettings = {
  headerText: "My Coffee Shop",
  footerText: "Thank you for your purchase!",
  includeDateTime: true,
};

const initialFinancial: FinancialSettings = {
  taxRate: 10,
  discounts: [
    { name: "Senior", rate: 20 },
    { name: "PWD", rate: 15 }
  ],
};

export default function SettingsPage() {
  const [general, setGeneral] = useState<GeneralSettings>(initialGeneral);
  const [receipt, setReceipt] = useState<ReceiptSettings>(initialReceipt);
  const [financial, setFinancial] = useState<FinancialSettings>(initialFinancial);
  const [newDiscountName, setNewDiscountName] = useState("");
  const [newDiscountRate, setNewDiscountRate] = useState(0);

  const handleAddDiscount = () => {
    if (!newDiscountName || newDiscountRate <= 0) return;
    setFinancial(prev => ({ ...prev, discounts: [...prev.discounts, { name: newDiscountName, rate: newDiscountRate }] }));
    setNewDiscountName("");
    setNewDiscountRate(0);
  };

  const handleRemoveDiscount = (index: number) => {
    setFinancial(prev => ({ ...prev, discounts: prev.discounts.filter((_, i) => i !== index) }));
  };

  const handleSave = () => {
    alert("All settings saved successfully!");
  };

  return (
    <div className="p-6 w-full min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="receipt">Receipt</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="mt-6 space-y-4 max-w-3xl">
          <Label>Company Name</Label>
          <Input value={general.companyName} onChange={e => setGeneral({ ...general, companyName: e.target.value })} className="w-full" />

          <Label>Company Email</Label>
          <Input value={general.companyEmail} onChange={e => setGeneral({ ...general, companyEmail: e.target.value })} className="w-full" />

          <Label>Company Logo URL</Label>
          <Input value={general.logoUrl} onChange={e => setGeneral({ ...general, logoUrl: e.target.value })} className="w-full" />

          <img src={general.logoUrl} alt="Logo Preview" className="h-40 w-auto rounded border mt-4" />
        </TabsContent>

        {/* Receipt Settings */}
        <TabsContent value="receipt" className="mt-6 space-y-4 max-w-3xl">
          <Label>Header Text</Label>
          <Input value={receipt.headerText} onChange={e => setReceipt({ ...receipt, headerText: e.target.value })} className="w-full" />

          <Label>Footer Text</Label>
          <Textarea value={receipt.footerText} onChange={e => setReceipt({ ...receipt, footerText: e.target.value })} className="w-full" />

          <div className="flex items-center space-x-2">
            <Checkbox checked={receipt.includeDateTime} onCheckedChange={checked => setReceipt({ ...receipt, includeDateTime: !!checked })} />
            <Label>Include Date & Time on Receipt</Label>
          </div>
        </TabsContent>

        {/* Financial Settings */}
        <TabsContent value="financial" className="mt-6 space-y-4 max-w-3xl">
          <Label>Tax Rate (%)</Label>
          <Input type="number" value={financial.taxRate} onChange={e => setFinancial({ ...financial, taxRate: parseFloat(e.target.value) })} className="w-full" />

          <div className="space-y-2">
            <Label>Discounts</Label>
            {financial.discounts.map((d, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Input value={d.name} readOnly className="w-32" />
                <Input type="number" value={d.rate} readOnly className="w-20" />
                <Button variant="destructive" onClick={() => handleRemoveDiscount(index)}>Remove</Button>
              </div>
            ))}

            <div className="flex items-center space-x-2 mt-2">
              <Input placeholder="Discount Name" value={newDiscountName} onChange={e => setNewDiscountName(e.target.value)} className="w-32" />
              <Input type="number" placeholder="Rate %" value={newDiscountRate} onChange={e => setNewDiscountRate(parseFloat(e.target.value))} className="w-20" />
              <Button onClick={handleAddDiscount}>Add Discount</Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <Button onClick={handleSave} className="h-12 mt-6">Save All Settings</Button>
    </div>
  );
}
