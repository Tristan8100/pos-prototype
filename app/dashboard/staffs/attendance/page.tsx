"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

// TYPES
type Staff = {
  id: number;
  name: string;
  role: string;
  clockedIn: boolean;
  clockInTime?: string;
};

// MOCK DATA
const initialStaff: Staff[] = [
  { id: 1, name: "Alice Johnson", role: "Manager", clockedIn: true, clockInTime: "08:15 AM" },
  { id: 2, name: "Bob Smith", role: "Barista", clockedIn: false },
  { id: 3, name: "Charlie Lee", role: "Barista", clockedIn: true, clockInTime: "09:05 AM" },
  { id: 4, name: "Diana Prince", role: "Barista", clockedIn: false },
];

export default function StaffAttendance() {
  const [staffList, setStaffList] = useState<Staff[]>(initialStaff);
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("all");

  // Clock In / Clock Out
  const toggleClock = (id: number) => {
    setStaffList((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              clockedIn: !s.clockedIn,
              clockInTime: !s.clockedIn ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : undefined,
            }
          : s
      )
    );
  };

  // Filter staff by search and role
  const filteredStaff = staffList.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesRole = selectedRole === "all" || s.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  // Get unique roles
  const roles = Array.from(new Set(staffList.map((s) => s.role)));

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Staff Attendance Tracker</h1>

      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <Input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Select value={selectedRole} onValueChange={setSelectedRole}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            {roles.map((r) => (
              <SelectItem key={r} value={r}>
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredStaff.map((s) => (
          <Card key={s.id} className="rounded-2xl shadow">
            <CardContent className="p-4 space-y-2">
              <h2 className="text-lg font-semibold">{s.name}</h2>
              <p className="text-sm">Role: {s.role}</p>
              <p className={`text-sm font-medium ${s.clockedIn ? "text-green-600" : "text-red-600"}`}>
                Status: {s.clockedIn ? `Clocked In (${s.clockInTime})` : "Clocked Out"}
              </p>
              <Button
                variant={s.clockedIn ? "destructive" : "default"}
                onClick={() => toggleClock(s.id)}
              >
                {s.clockedIn ? "Clock Out" : "Clock In"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}