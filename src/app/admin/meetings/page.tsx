"use client";

import { MeetingManagement } from "@/components/MeetingManagement";

export default function MeetingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-8">
      <h1 className="text-3xl font-bold mb-6">
        Meeting Management
      </h1>

      <MeetingManagement />
    </div>
  );
}