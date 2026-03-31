"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Settings, Receipt, Percent, Save, Trash2, Plus } from "lucide-react";

// TYPES (Unchanged)
type GeneralSettings = { companyName: string; companyEmail: string; logoUrl: string; };
type ReceiptSettings = { headerText: string; footerText: string; includeDateTime: boolean; };
type Discount = { name: string; rate: number; };
type FinancialSettings = { taxRate: number; discounts: Discount[]; };

// MOCK DATA (Unchanged)
const initialGeneral: GeneralSettings = {
  companyName: "Veen Coffee Roasters",
  companyEmail: "contact@veenpos.com",
  logoUrl: "https://images.unsplash.com/photo-1559703248-dcaaec9fab78?q=80&w=400&auto=format&fit=crop",
};

const initialReceipt: ReceiptSettings = {
  headerText: "VEEN COFFEE ROASTERS",
  footerText: "Thank you for supporting local brew!",
  includeDateTime: true,
};

const initialFinancial: FinancialSettings = {
  taxRate: 12,
  discounts: [
    { name: "Senior Citizen", rate: 20 },
    { name: "Student", rate: 10 }
  ],
};

export default function SettingsPage() {
  const [general, setGeneral] = useState<GeneralSettings>(initialGeneral);
  const [receipt, setReceipt] = useState<ReceiptSettings>(initialReceipt);
  const [financial, setFinancial] = useState<FinancialSettings>(initialFinancial);
  const [newDiscountName, setNewDiscountName] = useState("");
  const [newDiscountRate, setNewDiscountRate] = useState(0);

  // LOGIC (Unchanged)
  const handleAddDiscount = () => {
    if (!newDiscountName || newDiscountRate <= 0) return;
    setFinancial(prev => ({ ...prev, discounts: [...prev.discounts, { name: newDiscountName, rate: newDiscountRate }] }));
    setNewDiscountName("");
    setNewDiscountRate(0);
  };

  const handleRemoveDiscount = (index: number) => {
    setFinancial(prev => ({ ...prev, discounts: prev.discounts.filter((_, i) => i !== index) }));
  };

  const handleSave = () => { alert("All settings saved successfully!"); };

  return (
    <div className="min-h-screen bg-muted/40 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
            <p className="text-muted-foreground text-sm">Configure your VEENPOS instance and business rules.</p>
          </div>
          <Button onClick={handleSave} className="shadow-lg shadow-primary/20 gap-2">
            <Save className="size-4" />
            Save Changes
          </Button>
        </div>

        <Tabs defaultValue="general" className="w-full space-y-6">
          <TabsList className="bg-background border p-1 h-12 shadow-sm inline-flex w-auto">
            <TabsTrigger value="general" className="gap-2 px-6">
              <Settings className="size-4" /> General
            </TabsTrigger>
            <TabsTrigger value="receipt" className="gap-2 px-6">
              <Receipt className="size-4" /> Receipt
            </TabsTrigger>
            <TabsTrigger value="financial" className="gap-2 px-6">
              <Percent className="size-4" /> Financial
            </TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-background">
                <CardTitle>Business Profile</CardTitle>
                <CardDescription>Update your public-facing business identity.</CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="p-6 space-y-6 bg-background">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Company Name</Label>
                      <Input value={general.companyName} onChange={e => setGeneral({ ...general, companyName: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Support Email</Label>
                      <Input value={general.companyEmail} onChange={e => setGeneral({ ...general, companyEmail: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Logo URL</Label>
                      <Input value={general.logoUrl} onChange={e => setGeneral({ ...general, logoUrl: e.target.value })} />
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-6 bg-muted/20">
                    <Label className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Brand Preview</Label>
                    <img src={general.logoUrl} alt="Logo Preview" className="max-h-32 rounded-lg shadow-md" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Receipt Settings */}
          <TabsContent value="receipt">
            <Card className="border-none shadow-sm bg-background">
              <CardHeader>
                <CardTitle>Receipt Designer</CardTitle>
                <CardDescription>Customize the look and content of printed customer receipts.</CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Header Text</Label>
                      <Input value={receipt.headerText} onChange={e => setReceipt({ ...receipt, headerText: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Footer Note</Label>
                      <Textarea rows={4} value={receipt.footerText} onChange={e => setReceipt({ ...receipt, footerText: e.target.value })} />
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg border bg-muted/10">
                      <Checkbox id="time" checked={receipt.includeDateTime} onCheckedChange={checked => setReceipt({ ...receipt, includeDateTime: !!checked })} />
                      <Label htmlFor="time" className="text-sm font-medium leading-none cursor-pointer">Include Date & Time stamps</Label>
                    </div>
                  </div>
                  
                  {/* Virtual Receipt Preview */}
                  <div className="bg-white text-black p-6 rounded-sm shadow-xl border-t-8 border-primary mx-auto w-full max-w-[300px] font-mono text-[10px] space-y-4">
                    <div className="text-center space-y-1">
                      <p className="font-bold text-sm uppercase">{receipt.headerText || "YOUR LOGO"}</p>
                      {receipt.includeDateTime && <p>{new Date().toLocaleString()}</p>}
                    </div>
                    <Separator className="bg-black/10" />
                    <div className="space-y-1">
                      <div className="flex justify-between"><span>1x Iced Americano</span><span>$4.50</span></div>
                      <div className="flex justify-between"><span>1x Croissant</span><span>$3.50</span></div>
                    </div>
                    <Separator className="bg-black/10" />
                    <div className="flex justify-between font-bold text-xs uppercase"><span>Total</span><span>$8.00</span></div>
                    <div className="text-center pt-4 opacity-70">
                      <p>{receipt.footerText || "Thanks for visiting!"}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Financial Settings */}
          <TabsContent value="financial">
            <Card className="border-none shadow-sm bg-background">
              <CardHeader>
                <CardTitle>Tax & Discounts</CardTitle>
                <CardDescription>Manage your regional tax rates and customer discount programs.</CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="p-6 space-y-8">
                <div className="max-w-xs space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Base Tax Rate (%)</Label>
                  <div className="relative">
                    <Input type="number" value={financial.taxRate} onChange={e => setFinancial({ ...financial, taxRate: parseFloat(e.target.value) })} className="pl-8" />
                    <Percent className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Active Discounts</Label>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {financial.discounts.map((d, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-xl border bg-muted/10 group">
                        <div>
                          <p className="font-semibold text-sm">{d.name}</p>
                          <Badge variant="secondary" className="text-primary">{d.rate}% Off</Badge>
                        </div>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleRemoveDiscount(index)}>
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-end gap-3 pt-4 border-t">
                    <div className="flex-1 space-y-2 w-full">
                      <Label className="text-xs">New Discount Name</Label>
                      <Input placeholder="e.g. Early Bird" value={newDiscountName} onChange={e => setNewDiscountName(e.target.value)} />
                    </div>
                    <div className="w-full sm:w-32 space-y-2">
                      <Label className="text-xs">Rate %</Label>
                      <Input type="number" value={newDiscountRate} onChange={e => setNewDiscountRate(parseFloat(e.target.value))} />
                    </div>
                    <Button variant="secondary" onClick={handleAddDiscount} className="gap-2">
                      <Plus className="size-4" /> Add
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}