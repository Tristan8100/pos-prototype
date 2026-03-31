"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Clock, LogIn, LogOut, Calendar as CalendarIcon, UserCircle } from "lucide-react";

// MOCK AUTHENTICATED STAFF
const currentStaff = {
  id: 1,
  name: "Alice Johnson",
  role: "Barista",
};

type Attendance = {
  date: string;
  clockIn?: string;
  clockOut?: string;
};

// MOCK DATA (Mutable for demo purposes)
let attendanceData: Attendance[] = [];

export default function StaffClockInOut() {
  const [todayAttendance, setTodayAttendance] = useState<Attendance | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const existing = attendanceData.find((a) => a.date === today);
    if (existing) setTodayAttendance(existing);
  }, []);

  const handleClockIn = () => {
    if (!now) return;
    const nowStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const today = now.toISOString().split("T")[0];
    const newRecord: Attendance = { date: today, clockIn: nowStr };
    attendanceData.push(newRecord);
    setTodayAttendance(newRecord);
  };

  const handleClockOut = () => {
    if (!now || !todayAttendance || todayAttendance.clockOut) return;
    const nowStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const updated = { ...todayAttendance, clockOut: nowStr };
    attendanceData = attendanceData.map((a) =>
      a.date === todayAttendance.date ? updated : a
    );
    setTodayAttendance(updated);
  };

  const isOnShift = todayAttendance?.clockIn && !todayAttendance?.clockOut;

  return (
    <div className="min-h-screen bg-muted/40 p-6 flex flex-col items-center justify-center font-sans">
      <div className="w-full max-w-2xl space-y-8">
        
        {/* Branding & Welcome */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 font-bold text-xl tracking-tighter mb-4">
             <div className="size-6 bg-primary rounded flex items-center justify-center text-[10px] text-white">VP</div>
             VEENPOS Terminal
          </div>
          <h1 className="text-4xl font-black tracking-tight uppercase italic">Time Station</h1>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <UserCircle className="size-4" />
            <span className="font-medium">{currentStaff.name}</span>
            <Separator orientation="vertical" className="h-4" />
            <span className="text-xs uppercase font-bold tracking-widest">{currentStaff.role}</span>
          </div>
        </div>

        {/* The Clock/Action Card */}
        <Card className="border-none shadow-2xl bg-background overflow-hidden relative">
          {/* Status Glow Indicator */}
          <div className={`absolute top-0 left-0 w-full h-1.5 ${isOnShift ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'bg-muted'}`} />
          
          <CardContent className="p-10 space-y-10">
            {/* Big Digital Clock */}
            <div className="text-center space-y-2">
              <div className="text-7xl font-mono font-bold tracking-tighter tabular-nums">
                {now ? now.toLocaleTimeString([], { hour12: false }) : "--:--:--"}
              </div>
              <div className="flex items-center justify-center gap-2 text-muted-foreground font-medium">
                <CalendarIcon className="size-4" />
                {now ? now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : "--"}
              </div>
            </div>

            {/* Shift Status Badge */}
            <div className="flex justify-center">
              <Badge variant={isOnShift ? "default" : "secondary"} className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${isOnShift ? 'bg-green-500 hover:bg-green-500 text-white' : ''}`}>
                {isOnShift ? "Currently On Shift" : todayAttendance?.clockOut ? "Shift Completed" : "Waiting to Clock In"}
              </Badge>
            </div>

            {/* Large Interactive Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Button
                size="lg"
                className="h-24 rounded-2xl text-xl font-bold gap-3 shadow-xl transition-all active:scale-95"
                onClick={handleClockIn}
                disabled={!!todayAttendance?.clockIn}
              >
                <LogIn className="size-6" />
                Clock In
              </Button>

              <Button
                size="lg"
                variant="outline"
                className={`h-24 rounded-2xl text-xl font-bold gap-3 shadow-sm border-2 transition-all active:scale-95 ${isOnShift ? 'border-destructive text-destructive hover:bg-destructive/5' : ''}`}
                onClick={handleClockOut}
                disabled={!todayAttendance?.clockIn || !!todayAttendance?.clockOut}
              >
                <LogOut className="size-6" />
                Clock Out
              </Button>
            </div>

            {/* Shift Log Summary */}
            <div className="bg-muted/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                <Clock className="size-4" /> Today's Log
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] text-muted-foreground uppercase font-black">Entry</p>
                  <p className="text-2xl font-mono font-bold">{todayAttendance?.clockIn || "--:--"}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-[10px] text-muted-foreground uppercase font-black">Exit</p>
                  <p className="text-2xl font-mono font-bold">{todayAttendance?.clockOut || "--:--"}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help Footer */}
        <p className="text-center text-xs text-muted-foreground">
          Issues with your shift? <span className="underline cursor-pointer">Contact Manager</span>
        </p>
      </div>
    </div>
  );
}