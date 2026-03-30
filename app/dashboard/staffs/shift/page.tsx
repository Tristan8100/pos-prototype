"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// MOCK AUTHENTICATED STAFF
const currentStaff = {
  id: 1,
  name: "Alice Johnson",
  role: "Barista",
};

// TYPE
type Attendance = {
  date: string;
  clockIn?: string;
  clockOut?: string;
};

// MOCK ATTENDANCE DATA
let attendanceData: Attendance[] = [];

export default function StaffClockInOut() {
  const [todayAttendance, setTodayAttendance] = useState<Attendance | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  // set time only on client to avoid SSR mismatch
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // load today's attendance
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const existing = attendanceData.find((a) => a.date === today);
    if (existing) setTodayAttendance(existing);
  }, []);

  const handleClockIn = () => {
    if (!now) return;
    const nowStr = now.toTimeString().split(" ")[0];
    const today = now.toISOString().split("T")[0];
    const newRecord: Attendance = { date: today, clockIn: nowStr };
    attendanceData.push(newRecord);
    setTodayAttendance(newRecord);
    alert(`Clocked in at ${nowStr}`);
  };

  const handleClockOut = () => {
    if (!now || !todayAttendance || todayAttendance.clockOut) {
      alert("You have not clocked in yet or already clocked out.");
      return;
    }
    const nowStr = now.toTimeString().split(" ")[0];
    const updated = { ...todayAttendance, clockOut: nowStr };
    attendanceData = attendanceData.map((a) =>
      a.date === todayAttendance.date ? updated : a
    );
    setTodayAttendance(updated);
    alert(`Clocked out at ${nowStr}`);
  };

  return (
    <div className="p-6 w-full min-h-screen bg-gray-50 flex flex-col items-center justify-start">
      <h1 className="text-3xl font-bold mb-2">Staff Clock In/Out</h1>
      <p className="text-lg text-muted-foreground mb-6">
        Hello, {currentStaff.name} ({currentStaff.role})
      </p>

      <Card className="w-full max-w-3xl rounded-xl shadow">
        <CardContent className="space-y-4">
          <p className="text-lg font-semibold">
            Current Time: {now ? now.toLocaleTimeString() : "--:--:--"}
          </p>
          <p className="text-lg font-semibold">
            Date: {now ? now.toLocaleDateString() : "--/--/----"}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="default"
              className="flex-1"
              onClick={handleClockIn}
              disabled={todayAttendance?.clockIn !== undefined}
            >
              Clock In
            </Button>

            <Button
              variant="destructive"
              className="flex-1"
              onClick={handleClockOut}
              disabled={todayAttendance?.clockIn === undefined || todayAttendance?.clockOut !== undefined}
            >
              Clock Out
            </Button>
          </div>

          <div className="mt-4 space-y-1 text-lg">
            <p className="font-semibold">Today's Attendance:</p>
            <p>Clock In: {todayAttendance?.clockIn || "-"}</p>
            <p>Clock Out: {todayAttendance?.clockOut || "-"}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}