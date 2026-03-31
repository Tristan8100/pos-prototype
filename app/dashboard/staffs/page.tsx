"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Search, 
  UserPlus, 
  MoreHorizontal, 
  Mail, 
  ShieldCheck, 
  Trash2, 
  Edit3, 
  ExternalLink,
  Filter
} from "lucide-react";
import Link from "next/link";

// TYPES (Unchanged)
type Staff = { id: number; name: string; email: string; role: string; };
type Role = { id: number; name: string; };

const initialRoles: Role[] = [
  { id: 1, name: "Manager" },
  { id: 2, name: "Barista" },
  { id: 3, name: "Cashier" },
];

const initialStaff: Staff[] = [
  { id: 1, name: "Alice Johnson", email: "alice@veenpos.com", role: "Manager" },
  { id: 2, name: "Bob Smith", email: "bob@veenpos.com", role: "Barista" },
  { id: 3, name: "Charlie Davis", email: "charlie@veenpos.com", role: "Cashier" },
];

export default function StaffPage() {
  const [staffList, setStaffList] = useState<Staff[]>(initialStaff);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Staff | null>(null);
  const [form, setForm] = useState({ name: "", email: "", role: "" });

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.role) return;
    if (editing) {
      setStaffList((prev) => prev.map(s => s.id === editing.id ? { ...s, ...form } : s));
    } else {
      setStaffList((prev) => [...prev, { id: Date.now(), ...form }]);
    }
    setOpen(false);
    setEditing(null);
    setForm({ name: "", email: "", role: "" });
  };

  const handleEdit = (staff: Staff) => {
    setEditing(staff);
    setForm({ name: staff.name, email: staff.email, role: staff.role });
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setStaffList((prev) => prev.filter(s => s.id !== id));
  };

  const filteredStaff = staffList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "all" ? true : s.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen bg-muted/40 p-6 space-y-6 font-sans">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Staff Directory</h1>
          <p className="text-muted-foreground text-sm">Manage team access and assigned roles for this branch.</p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 shadow-lg shadow-primary/20" onClick={() => { setEditing(null); setForm({ name: "", email: "", role: "" }); }}>
              <UserPlus className="size-4" />
              Add Team Member
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">{editing ? "Edit Staff Details" : "Invite Staff Member"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                <Input placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Email Address</label>
                <Input type="email" placeholder="john@veenpos.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Access Role</label>
                <Select value={form.role} onValueChange={(value) => setForm({ ...form, role: value })}>
                  <SelectTrigger><SelectValue placeholder="Select a role" /></SelectTrigger>
                  <SelectContent>
                    {initialRoles.map(r => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit} className="px-8">{editing ? "Save Changes" : "Invite Member"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter Bar */}
      <Card className="border-none shadow-sm bg-background/60 backdrop-blur-md">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name or email..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="pl-9 bg-transparent border-none shadow-none focus-visible:ring-0 text-base"
            />
          </div>
          <Separator orientation="vertical" className="hidden md:block h-10" />
          <div className="flex items-center gap-2">
            <Filter className="size-4 text-muted-foreground" />
            <Select onValueChange={setRoleFilter} value={roleFilter}>
              <SelectTrigger className="w-[180px] border-none bg-transparent shadow-none focus:ring-0">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {initialRoles.map(r => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredStaff.map(staff => (
          <Card key={staff.id} className="group border-none shadow-sm bg-background hover:shadow-md transition-all duration-300 overflow-hidden">
            <div className="h-2 bg-primary/10 group-hover:bg-primary transition-colors" />
            <CardContent className="p-5 space-y-5">
              <div className="flex justify-between items-start">
                <div className="size-12 rounded-2xl bg-muted flex items-center justify-center text-xl font-bold text-primary">
                  {staff.name.charAt(0)}
                </div>
                <Badge variant="secondary" className="bg-muted/50 text-[10px] font-bold uppercase tracking-tight">
                  {staff.role}
                </Badge>
              </div>

              <div className="space-y-1">
                <h2 className="text-lg font-bold truncate">{staff.name}</h2>
                <div className="flex items-center gap-2 text-muted-foreground text-xs">
                  <Mail className="size-3" />
                  <span className="truncate">{staff.email}</span>
                </div>
              </div>

              <Separator className="opacity-50" />

              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" onClick={() => handleEdit(staff)}>
                  <Edit3 className="size-3" /> Edit
                </Button>
                <Link href={`/dashboard/staffs/${staff.id}`} className="w-full">
                  <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5 w-full">
                    <ExternalLink className="size-3" /> Profile
                  </Button>
                </Link>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full h-8 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive gap-1.5"
                onClick={() => handleDelete(staff.id)}
              >
                <Trash2 className="size-3" /> Remove Member
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredStaff.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="size-20 bg-muted rounded-full flex items-center justify-center">
            <Users2 className="size-10 text-muted-foreground/40" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">No staff members found</h3>
            <p className="text-muted-foreground">Try adjusting your search or role filter.</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Additional Icon for the Empty State
function Users2({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}