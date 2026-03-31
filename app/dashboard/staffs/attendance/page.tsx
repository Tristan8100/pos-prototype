"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Users, 
  UserCheck, 
  UserMinus, 
  Search, 
  Clock, 
  ArrowRightLeft,
  Filter
} from "lucide-react";

// TYPES
type Staff = {
  id: number;
  name: string;
  role: string;
  clockedIn: boolean;
  clockInTime?: string;
  lastActive?: string;
};

// MOCK DATA
const initialStaff: Staff[] = [
  { id: 1, name: "Alice Johnson", role: "Manager", clockedIn: true, clockInTime: "08:15 AM", lastActive: "Just now" },
  { id: 2, name: "Bob Smith", role: "Barista", clockedIn: false, lastActive: "Yesterday" },
  { id: 3, name: "Charlie Lee", role: "Barista", clockedIn: true, clockInTime: "09:05 AM", lastActive: "5 mins ago" },
  { id: 4, name: "Diana Prince", role: "Barista", clockedIn: false, lastActive: "2 days ago" },
];

export default function StaffAttendanceTracker() {
  const [staffList, setStaffList] = useState<Staff[]>(initialStaff);
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("all");

  // Stats calculation
  const stats = useMemo(() => {
    const total = staffList.length;
    const present = staffList.filter(s => s.clockedIn).length;
    return { total, present, absent: total - present };
  }, [staffList]);

  const toggleClock = (id: number) => {
    setStaffList((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              clockedIn: !s.clockedIn,
              clockInTime: !s.clockedIn ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : undefined,
              lastActive: "Just now"
            }
          : s
      )
    );
  };

  const filteredStaff = staffList.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesRole = selectedRole === "all" || s.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const roles = Array.from(new Set(staffList.map((s) => s.role)));

  return (
    <div className="min-h-screen bg-muted/40 p-4 md:p-8 space-y-8 font-sans">
      {/* Header & Live Summary */}
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance Tracker</h1>
          <p className="text-muted-foreground text-sm font-medium italic">Monitoring branch-wide activity in real-time.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={<Users className="size-4" />} label="Total Staff" value={stats.total} color="text-blue-600" />
          <StatCard icon={<UserCheck className="size-4" />} label="Currently Present" value={stats.present} color="text-green-600" />
          <StatCard icon={<UserMinus className="size-4" />} label="Off Shift" value={stats.absent} color="text-red-600" />
        </div>
      </div>

      {/* Filter Toolbar */}
      <Card className="border-none shadow-sm bg-background/60 backdrop-blur-md sticky top-4 z-10">
        <CardContent className="p-3 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <Input
              placeholder="Quick search by name..."
              className="pl-9 bg-transparent border-none shadow-none focus-visible:ring-0"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Separator orientation="vertical" className="hidden sm:block h-10" />
          <div className="flex items-center gap-2">
            <Filter className="size-3 text-muted-foreground" />
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-[180px] border-none bg-transparent shadow-none focus:ring-0">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {roles.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredStaff.map((s) => (
          <Card key={s.id} className="border-none shadow-sm bg-background hover:shadow-md transition-shadow group overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-bold">{s.name}</CardTitle>
                  <CardDescription className="text-[10px] font-black uppercase tracking-widest text-primary/70">{s.role}</CardDescription>
                </div>
                <div className={`size-3 rounded-full animate-pulse ${s.clockedIn ? 'bg-green-500' : 'bg-muted'}`} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant={s.clockedIn ? "default" : "secondary"} className={s.clockedIn ? "bg-green-500 text-white" : ""}>
                    {s.clockedIn ? "Active" : "Away"}
                  </Badge>
                </div>
                {s.clockedIn && (
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Clocked In</span>
                    <span className="font-mono font-bold text-primary">{s.clockInTime}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Last Activity</span>
                  <span className="font-medium italic">{s.lastActive}</span>
                </div>
              </div>

              <Button
                className={`w-full h-10 gap-2 rounded-xl transition-all ${s.clockedIn ? 'bg-muted hover:bg-red-50 text-red-600 shadow-none' : 'shadow-lg shadow-primary/20'}`}
                variant="ghost"
                onClick={() => toggleClock(s.id)}
              >
                <ArrowRightLeft className="size-4" />
                {s.clockedIn ? "Force Clock Out" : "Override Clock In"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: number, color: string }) {
  return (
    <Card className="border-none shadow-sm bg-background overflow-hidden relative">
      <CardContent className="p-5 flex items-center gap-4">
        <div className={`p-3 rounded-2xl bg-muted/50 ${color}`}>{icon}</div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}