"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  createMeeting,
  getMeetings,
  deleteMeeting,
  updateMeeting,
} from "@/lib/store";
import type { Meeting } from "@/types/auth";

export function MeetingManagement() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [location, setLocation] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

useEffect(() => {
  setMeetings(getMeetings());
}, []);

const handleAddMeeting = () => {
  setError("");
  setMessage("");

  if (!title.trim()) {
    setError("Meeting title is required.");
    return;
  }

  if (!date) {
    setError("Please select a meeting date.");
    return;
  }

  if (!startTime || !endTime) {
    setError("Please select start and end time.");
    return;
  }

  const newMeeting = createMeeting({
    title,
    description,
    date: new Date(date),
    startTime,
    endTime,
    location,
    createdBy: "admin@attendance.local",
  });

  setMeetings([...meetings, newMeeting]);

  setMessage("✅ Meeting created successfully.");

  resetForm();
};

  const handleDeleteMeeting = (id: string) => {
    if (confirm("Are you sure you want to delete this meeting?")) {
      deleteMeeting(id);
      setMeetings(meetings.filter((m) => m.id !== id));
    }
  };

  const handleEditMeeting = (meeting: Meeting) => {
    setEditingId(meeting.id);
    setTitle(meeting.title);
    setDescription(meeting.description);
    setDate(meeting.date.toISOString().split("T")[0]);
    setStartTime(meeting.startTime);
    setEndTime(meeting.endTime);
    setLocation(meeting.location);
  };

  const handleSaveEdit = (id: string) => {
  const updated = updateMeeting(id, {
    title,
    description,
    date: new Date(date),
    startTime,
    endTime,
    location,
  });

  if (updated) {
    setMeetings(
      meetings.map((m) => (m.id === id ? updated : m))
    );

    setEditingId(null);

    setMessage("✅ Meeting updated successfully.");

    resetForm();
  }
};

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDate("");
    setStartTime("");
    setEndTime("");
    setLocation("");
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">
          {editingId ? "Edit Meeting" : "Create New Meeting"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
  <label className="block text-sm font-medium mb-2">
    Meeting Title
  </label>
  <Input
    placeholder="Enter meeting title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />
</div>

<div>
  <label className="block text-sm font-medium mb-2">
    Location
  </label>
  <Input
    placeholder="Enter meeting location"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
  />
</div>

<div className="md:col-span-2">
  <label className="block text-sm font-medium mb-2">
    Description
  </label>
  <Input
    placeholder="Enter meeting description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />
</div>

<div>
  <label className="block text-sm font-medium mb-2">
    Meeting Date
  </label>
  <Input
    type="date"
    value={date}
    onChange={(e) => setDate(e.target.value)}
  />
</div>

<div>
  <label className="block text-sm font-medium mb-2">
    Start Time
  </label>
  <Input
    type="time"
    value={startTime}
    onChange={(e) => setStartTime(e.target.value)}
  />
</div>

<div>
  <label className="block text-sm font-medium mb-2">
    End Time
  </label>
  <Input
    type="time"
    value={endTime}
    onChange={(e) => setEndTime(e.target.value)}
  />
</div>
          <div className="md:col-span-2 flex gap-2">
            <Button
              onClick={editingId ? () => handleSaveEdit(editingId) : handleAddMeeting}
              className="flex-1"
            >
              {editingId ? "Update Meeting" : "Create Meeting"}
            </Button>
            {editingId && (
              <Button
                variant="outline"
                onClick={() => {
                  setEditingId(null);
                  resetForm();
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {meetings.map((meeting) => (
          <div
            key={meeting.id}
            className="bg-gray-900 border border-gray-700 rounded-lg p-4 hover:border-blue-500 transition"
          >
            <h3 className="text-lg font-bold mb-2">{meeting.title}</h3>
            {meeting.description && (
              <p className="text-gray-400 text-sm mb-3">{meeting.description}</p>
            )}
            <div className="space-y-2 text-sm text-gray-400 mb-4">
              <div>📅 {new Date(meeting.date).toLocaleDateString()}</div>
              <div>
                🕐 {meeting.startTime} - {meeting.endTime}
              </div>
              {meeting.location && <div>📍 {meeting.location}</div>}
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleEditMeeting(meeting)}
                className="flex-1"
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleDeleteMeeting(meeting.id)}
                className="flex-1"
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      {meetings.length === 0 && !editingId && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-12 text-center">
          <p className="text-gray-400">No meetings scheduled yet</p>
        </div>
      )}
    </div>
  );
}
