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
import Link from "next/link";

// TYPES

type Staff = {
  id: number;
  name: string;
  email: string;
  role: string;
};

type Role = {
  id: number;
  name: string;
};

// MOCK DATA
const initialRoles: Role[] = [
  { id: 1, name: "Manager" },
  { id: 2, name: "Barista" },
  { id: 3, name: "Cashier" },
];

const initialStaff: Staff[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Manager" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Barista" },
];

export default function StaffPage() {
  const [staffList, setStaffList] = useState<Staff[]>(initialStaff);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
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
    const matchesRole = roleFilter ? s.role === roleFilter : true;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="p-6 space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <h1 className="text-2xl font-bold">Staff</h1>

        <div className="flex flex-col sm:flex-row gap-2">
          <Select onValueChange={setRoleFilter} value={roleFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by Role" />
            </SelectTrigger>
            <SelectContent>
              {initialRoles.map(r => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}
            </SelectContent>
          </Select>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { setEditing(null); setForm({ name: "", email: "", role: "" }); }}>Add Staff</Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editing ? "Edit Staff" : "Create Staff"}</DialogTitle>
              </DialogHeader>

              <div className="space-y-3">
                <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <Input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <Select value={form.role} onValueChange={(value) => setForm({ ...form, role: value })}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>
                  <SelectContent>
                    {initialRoles.map(r => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <DialogFooter>
                <Button onClick={handleSubmit}>{editing ? "Save Changes" : "Create"}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Input placeholder="Search staff by name or email" value={search} onChange={(e) => setSearch(e.target.value)} className="mb-4" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredStaff.map(staff => (
          <Card key={staff.id} className="rounded-2xl shadow">
            <CardContent className="p-4 space-y-3">
              <div>
                <h2 className="text-lg font-semibold">{staff.name}</h2>
                <p className="text-sm">Email: {staff.email}</p>
                <p className="text-sm">Role: {staff.role}</p>
              </div>

              <Button variant="outline" className="w-full" onClick={() => handleEdit(staff)}>Edit</Button>
              <Button variant="destructive" className="w-full" onClick={() => handleDelete(staff.id)}>Delete</Button>
              <Link href={`/dashboard/staffs/${staff.id}`}>
                  <Button>View</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}