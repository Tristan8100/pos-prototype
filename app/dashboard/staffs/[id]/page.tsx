"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Clock, 
  Receipt, 
  Calendar, 
  DollarSign, 
  User,
  TrendingUp,
  History
} from "lucide-react";

// TYPES (Unchanged)
type Attendance = { date: string; clockIn: string; clockOut: string; };
type Transaction = { id: number; date: string; product: string; amount: number; };
type Staff = { id: number; name: string; role: string; attendance: Attendance[]; transactions: Transaction[]; };

// MOCK DATA (Updated for 2026 consistency)
const staffData: Staff[] = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Manager",
    attendance: [
      { date: "2026-03-30", clockIn: "08:10", clockOut: "17:05" },
      { date: "2026-03-31", clockIn: "08:15", clockOut: "17:00" },
    ],
    transactions: [
      { id: 101, date: "2026-03-30", product: "Signature Iced Coffee", amount: 120 },
      { id: 102, date: "2026-03-31", product: "Ceremonial Matcha", amount: 150 },
      { id: 105, date: "2026-03-31", product: "Caramel Macchiato", amount: 135 },
    ],
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Barista",
    attendance: [
      { date: "2026-03-31", clockIn: "09:00", clockOut: "18:00" },
    ],
    transactions: [
      { id: 103, date: "2026-03-31", product: "Classic Milk Tea", amount: 100 },
    ],
  },
];

export default function StaffDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const staffId = Number(params.id);

  const staff = staffData.find((s) => s.id === staffId);

  if (!staff) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <p className="text-destructive font-medium">Staff member not found.</p>
        <Button variant="outline" onClick={() => router.back()}>Go Back</Button>
      </div>
    );
  }

  // Calculate quick stats
  const totalSales = staff.transactions.reduce((acc, curr) => acc + curr.amount, 0);
  const totalOrders = staff.transactions.length;

  return (
    <div className="min-h-screen bg-muted/40 p-4 md:p-8 space-y-8 font-sans">
      {/* Top Navigation & Breadcrumb */}
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => router.back()} 
          className="gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to Staff
        </Button>
        <Badge variant="outline" className="bg-background">ID: #00{staff.id}</Badge>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Profile Card & Stats */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden bg-background">
            <div className="h-24 bg-gradient-to-r from-primary/80 to-primary" />
            <CardContent className="relative pt-0 text-center pb-8">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 size-24 rounded-3xl bg-background p-1 shadow-lg">
                <div className="size-full rounded-2xl bg-muted flex items-center justify-center text-3xl font-bold text-primary">
                  {staff.name.charAt(0)}
                </div>
              </div>
              <div className="mt-14 space-y-1">
                <h1 className="text-2xl font-bold tracking-tight">{staff.name}</h1>
                <p className="text-muted-foreground font-medium">{staff.role}</p>
              </div>
              <div className="mt-6 flex justify-center gap-2">
                <Button size="sm" className="rounded-full px-6">Message</Button>
                <Button size="sm" variant="outline" className="rounded-full">Settings</Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Analytics Card */}
          <Card className="border-none shadow-sm bg-background">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <TrendingUp className="size-4" /> Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-end">
                <p className="text-xs text-muted-foreground">Total Sales Generated</p>
                <p className="text-xl font-bold">₱{totalSales.toLocaleString()}</p>
              </div>
              <div className="flex justify-between items-end">
                <p className="text-xs text-muted-foreground">Orders Handled</p>
                <p className="text-xl font-bold">{totalOrders}</p>
              </div>
              <Separator />
              <div className="flex justify-between items-end">
                <p className="text-xs text-muted-foreground">Avg. Order Value</p>
                <p className="text-sm font-bold">₱{(totalSales / (totalOrders || 1)).toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Section */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="attendance" className="w-full">
            <TabsList className="bg-background border p-1 h-12 shadow-sm mb-6">
              <TabsTrigger value="attendance" className="gap-2 px-8">
                <Clock className="size-4" /> Attendance
              </TabsTrigger>
              <TabsTrigger value="transactions" className="gap-2 px-8">
                <History className="size-4" /> Transaction History
              </TabsTrigger>
            </TabsList>

            {/* Attendance Content */}
            <TabsContent value="attendance" className="space-y-3 outline-none">
              {staff.attendance.length > 0 ? (
                staff.attendance.map((a, idx) => (
                  <Card key={idx} className="border-none shadow-sm hover:bg-muted/30 transition-colors">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                          <Calendar className="size-5" />
                        </div>
                        <div>
                          <p className="font-bold text-sm">{new Date(a.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                          <p className="text-xs text-muted-foreground italic">Full Shift Completed</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-mono font-bold">{a.clockIn} — {a.clockOut}</p>
                        <Badge variant="outline" className="text-[10px] uppercase font-bold py-0 h-4 border-primary/20 text-primary">8.5 hrs</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <EmptyState message="No attendance records found for this period." icon={<Clock className="size-8" />} />
              )}
            </TabsContent>

            {/* Transactions Content */}
            <TabsContent value="transactions" className="space-y-3 outline-none">
              {staff.transactions.length > 0 ? (
                staff.transactions.map((t) => (
                  <Card key={t.id} className="border-none shadow-sm hover:bg-muted/30 transition-colors">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="size-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
                          <Receipt className="size-5" />
                        </div>
                        <div>
                          <p className="font-bold text-sm">{t.product}</p>
                          <p className="text-xs text-muted-foreground">{t.date} • Order #{t.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 font-bold text-primary">
                        <DollarSign className="size-4" />
                        <span>{t.amount.toFixed(2)}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <EmptyState message="No transactions processed by this staff." icon={<Receipt className="size-8" />} />
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ message, icon }: { message: string; icon: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 bg-background rounded-3xl border-2 border-dashed border-muted">
      <div className="text-muted-foreground opacity-20 mb-3">{icon}</div>
      <p className="text-muted-foreground text-sm font-medium">{message}</p>
    </div>
  );
}