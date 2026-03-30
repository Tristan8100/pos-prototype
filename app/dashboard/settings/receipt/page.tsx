"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

// TYPE

type ReceiptSettings = {
  headerText: string;
  footerText: string;
  companyLogoUrl: string;
  includeDateTime: boolean;
};

// MOCK DATA
const initialReceiptSettings: ReceiptSettings = {
  headerText: "My Coffee Shop",
  footerText: "Thank you for your purchase!",
  companyLogoUrl: "https://picsum.photos/600/150",
  includeDateTime: true,
};

export default function ReceiptSettingsPage() {
  const [settings, setSettings] = useState<ReceiptSettings>(initialReceiptSettings);
  const [form, setForm] = useState<ReceiptSettings>(initialReceiptSettings);

  const handleSave = () => {
    setSettings(form);
    alert("Receipt settings saved successfully!");
  };

  return (
    <div className="p-6 w-full min-h-screen space-y-6">
      <h1 className="text-3xl font-bold">Receipt Settings</h1>

      <div className="space-y-4 w-full max-w-2xl">
        <div className="space-y-2 w-full">
          <Label>Header Text</Label>
          <Input value={form.headerText} onChange={e => setForm({ ...form, headerText: e.target.value })} className="w-full" />
        </div>

        <div className="space-y-2 w-full">
          <Label>Footer Text</Label>
          <Textarea value={form.footerText} onChange={e => setForm({ ...form, footerText: e.target.value })} className="w-full" />
        </div>

        <div className="space-y-2 w-full">
          <Label>Company Logo URL</Label>
          <Input value={form.companyLogoUrl} onChange={e => setForm({ ...form, companyLogoUrl: e.target.value })} className="w-full" />
        </div>

        <div className="flex items-center space-x-2">
          <Input type="checkbox" checked={form.includeDateTime} onChange={e => setForm({ ...form, includeDateTime: e.target.checked })} />
          <Label>Include Date & Time on Receipt</Label>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <img src={form.companyLogoUrl} alt="Logo Preview" className="h-32 w-auto rounded border" />
          <Button onClick={handleSave} className="h-12 self-start">Save Receipt Settings</Button>
        </div>
      </div>
    </div>
  );
}