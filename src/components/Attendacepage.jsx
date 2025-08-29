import React, { useState, useMemo } from "react";
import {
  GraduationCap,
  Users,
  Calendar as CalendarIcon,
  Check,
  X,
  Clock,
  Check as CheckCheckIcon,
  RefreshCw,
  Save,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// Simple date formatting function: yyyy-MM-dd
function formatDate(date) {
  const d = new Date(date);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// Mock data
const mockBatches = [
  {
    id: "batch-1",
    name: "React Development - Batch A",
    students: [
      { id: "1", name: "Alice Johnson", rollNumber: "RD001" },
      { id: "2", name: "Bob Smith", rollNumber: "RD002" },
      { id: "3", name: "Charlie Brown", rollNumber: "RD003" },
      { id: "4", name: "Diana Prince", rollNumber: "RD004" },
      { id: "5", name: "Edward Norton", rollNumber: "RD005" },
    ],
  },
  {
    id: "batch-2",
    name: "Node.js Backend - Batch B",
    students: [
      { id: "6", name: "Frank Miller", rollNumber: "NB001" },
      { id: "7", name: "Grace Lee", rollNumber: "NB002" },
      { id: "8", name: "Henry Wilson", rollNumber: "NB003" },
      { id: "9", name: "Ivy Chen", rollNumber: "NB004" },
    ],
  },
  {
    id: "batch-3",
    name: "Full Stack - Batch C",
    students: [
      { id: "10", name: "Jack Ryan", rollNumber: "FS001" },
      { id: "11", name: "Kate Adams", rollNumber: "FS002" },
      { id: "12", name: "Leo Garcia", rollNumber: "FS003" },
    ],
  },
];

function Attendance() {
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));
  const [attendanceData, setAttendanceData] = useState({});
  const [expandedStudent, setExpandedStudent] = useState(null);

  const selectedBatch = useMemo(
    () => mockBatches.find((b) => b.id === selectedBatchId),
    [selectedBatchId]
  );

  const dateKey = selectedDate;

  const getKey = (studentId) => `${studentId}-${dateKey}`;
  const getStatus = (studentId) => attendanceData[getKey(studentId)]?.status || "absent";

  const updateStatus = (studentId, status) => {
    const key = getKey(studentId);
    setAttendanceData((prev) => ({
      ...prev,
      [key]: { studentId, status, date: dateKey },
    }));
  };

  const markAllPresent = () => {
    if (!selectedBatch) return;
    selectedBatch.students.forEach((s) => updateStatus(s.id, "present"));
  };

  const resetAll = () => {
    if (!selectedBatch) return;
    selectedBatch.students.forEach((s) => updateStatus(s.id, "absent"));
  };

  const saveAttendance = () => {
    // In a real app, this would save to an API
    console.log("Saving attendance:", attendanceData);
  };

  const hasChanges =
    selectedBatch &&
    selectedBatch.students.some((s) => attendanceData[getKey(s.id)] !== undefined);

  const summary = selectedBatch
    ? selectedBatch.students.reduce(
        (acc, s) => {
          acc[getStatus(s.id)]++;
          return acc;
        },
        { present: 0, absent: 0, late: 0 }
      )
    : { present: 0, absent: 0, late: 0 };

  const statusBadge = (status) => {
    if (status === "present")
      return (
        <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
          <Check className="h-4 w-4" /> Present
        </span>
      );
    if (status === "absent")
      return (
        <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
          <X className="h-4 w-4" /> Absent
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
        <Clock className="h-4 w-4" /> Late
      </span>
    );
  };

  const toggleStudentExpanded = (studentId) => {
    setExpandedStudent(expandedStudent === studentId ? null : studentId);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              {/* <GraduationCap className="h-6 w-6 text-blue-600" /> */}
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Attendance Management</h1>
          </div>
          <p className="text-gray-500 ml-11">Manage student attendance across batches</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Batch Selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2 ml-4">
                {/* <Users className="h-4 w-4" /> */}
                Select Batch
              </label>
              <div className="relative">
                <select
                  className="w-full border border-gray-300 rounded-lg p-3 pl-10 appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  value={selectedBatchId}
                  onChange={(e) => setSelectedBatchId(e.target.value)}
                >
                  <option value="">Choose a batch</option>
                  {mockBatches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.students.length} students)
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Date Selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2 ml-3">
                {/* <CalendarIcon className="h-4 w-4" /> */}
                Select Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg p-3 pl-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={dateKey}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
                {/* <CalendarIcon className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" /> */}
              </div>
            </div>
          </div>
        </div>

        {/* Summary & Actions */}
        {selectedBatch && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <div className="text-2xl font-bold text-green-700">{summary.present}</div>
                <div className="text-sm text-green-600">Present</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                <div className="text-2xl font-bold text-red-700">{summary.absent}</div>
                <div className="text-sm text-red-600">Absent</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                <div className="text-2xl font-bold text-yellow-700">{summary.late}</div>
                <div className="text-sm text-yellow-600">Late</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <div className="text-2xl font-bold text-blue-700">{selectedBatch.students.length}</div>
                <div className="text-sm text-blue-600">Total Students</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
              <button
                onClick={markAllPresent}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <CheckCheckIcon className="h-4 w-4" /> Mark All Present
              </button>
              <button
                onClick={resetAll}
                className="flex items-center gap-2 px-4 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                <RefreshCw className="h-4 w-4" /> Reset All
              </button>
              <button
                onClick={saveAttendance}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg ml-auto disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
                disabled={!hasChanges}
              >
                <Save className="h-4 w-4" /> Save Attendance
              </button>
            </div>
          </div>
        )}

        {/* Student List */}
        {selectedBatch && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800">Student List</h2>
              <p className="text-sm text-gray-500">{selectedBatch.students.length} students in this batch</p>
            </div>
            <div className="divide-y divide-gray-100">
              {selectedBatch.students.map((s) => {
                const status = getStatus(s.id);
                const isExpanded = expandedStudent === s.id;
                
                return (
                  <div key={s.id} className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center text-gray-600 font-medium">
                          {s.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{s.name}</div>
                          <div className="text-sm text-gray-500">Roll: {s.rollNumber}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {statusBadge(status)}
                        <button 
                          onClick={() => toggleStudentExpanded(s.id)}
                          className="p-1.5 rounded-lg hover:bg-gray-100"
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 text-gray-500" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-gray-500" />
                          )}
                        </button>
                      </div>
                    </div>
                    
                    {isExpanded && (
                      <div className="mt-4 pl-14 space-y-3">
                        <div className="text-sm font-medium text-gray-700">Mark attendance:</div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateStatus(s.id, "present")}
                            className={`flex-1 px-4 py-2 rounded-lg border ${
                              status === "present" 
                                ? "bg-green-100 border-green-500 text-green-700" 
                                : "border-gray-200 hover:bg-gray-50 text-gray-700"
                            } transition-colors`}
                          >
                            Present
                          </button>
                          <button
                            onClick={() => updateStatus(s.id, "absent")}
                            className={`flex-1 px-4 py-2 rounded-lg border ${
                              status === "absent" 
                                ? "bg-red-100 border-red-500 text-red-700" 
                                : "border-gray-200 hover:bg-gray-50 text-gray-700"
                            } transition-colors`}
                          >
                            Absent
                          </button>
                          <button
                            onClick={() => updateStatus(s.id, "late")}
                            className={`flex-1 px-4 py-2 rounded-lg border ${
                              status === "late" 
                                ? "bg-yellow-100 border-yellow-500 text-yellow-700" 
                                : "border-gray-200 hover:bg-gray-50 text-gray-700"
                            } transition-colors`}
                          >
                            Late
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {!selectedBatch && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="mx-auto w-max p-4 bg-gray-100 rounded-full mb-4">
              {/* <GraduationCap className="h-8 w-8 text-gray-400" /> */}
            </div>
            <h3 className="text-lg font-medium text-gray-700 mb-1">No batch selected</h3>
            <p className="text-gray-500">Select a batch from the dropdown to begin marking attendance.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Attendance;