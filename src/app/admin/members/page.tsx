"use client";

import { MemberManagement } from "@/components/MemberManagement";

export default function MembersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-8">
      <h1 className="text-3xl font-bold mb-6">
        Member Management
      </h1>

      <MemberManagement />
    </div>
  );
}