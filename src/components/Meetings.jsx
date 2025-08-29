import { useState } from "react";
import { format, addDays, isBefore } from "date-fns";
import {
  FiCalendar,
  FiClock,
  FiUsers,
  FiPlus,
  FiTrash2,
  FiEdit2,
  FiVideo,
  FiCheckCircle,
  FiXCircle,
  FiSend,
} from "react-icons/fi";

const mockBatches = [
  {
    id: "batch-1",
    name: "React Development - Batch A",
    trainees: [
      { id: "t1", name: "Alice Johnson", email: "alice@example.com" },
      { id: "t2", name: "Bob Smith", email: "bob@example.com" },
    ],
  },
  {
    id: "batch-2",
    name: "Node.js Backend - Batch B",
    trainees: [
      { id: "t3", name: "Charlie Brown", email: "charlie@example.com" },
      { id: "t4", name: "Diana Prince", email: "diana@example.com" },
    ],
  },
];

const mockMeetings = [
  {
    id: "m1",
    title: "React Hooks Introduction",
    description: "Introduction to React hooks and their usage",
    batchId: "batch-1",
    date: addDays(new Date(), 1),
    duration: 60,
    meetingLink: "https://zoom.us/j/123456789",
    status: "scheduled",
    createdBy: "trainer1",
    createdAt: new Date(),
  },
  {
    id: "m2",
    title: "Node.js Event Loop",
    description: "Deep dive into Node.js event loop",
    batchId: "batch-2",
    date: addDays(new Date(), 2),
    duration: 90,
    meetingLink: "https://zoom.us/j/987654321",
    status: "scheduled",
    createdBy: "trainer1",
    createdAt: new Date(),
  },
];

const Meetings = () => {
  const [meetings, setMeetings] = useState(mockMeetings);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    title: "",
    description: "",
    batchId: "",
    date: new Date(),
    duration: 60,
    meetingLink: "",
  });
  const [filter, setFilter] = useState("all");

  const selectedBatch = mockBatches.find((batch) => batch.id === selectedBatchId);
  
  const filteredMeetings = meetings.filter((meeting) => {
    if (filter === "upcoming") return meeting.status === "scheduled" && isBefore(new Date(), meeting.date);
    if (filter === "past") return meeting.status === "completed" || (meeting.status === "scheduled" && isBefore(meeting.date, new Date()));
    if (filter === "canceled") return meeting.status === "canceled";
    return true;
  });

  const handleCreateMeeting = () => {
    if (!newMeeting.title || !newMeeting.batchId || !newMeeting.meetingLink) {
      alert("Please fill all required fields");
      return;
    }

    const meeting = {
      id: `m${Date.now()}`,
      ...newMeeting,
      status: "scheduled",
      createdBy: "trainer1",
      createdAt: new Date(),
    };

    setMeetings([...meetings, meeting]);
    setShowCreateModal(false);
    setNewMeeting({
      title: "",
      description: "",
      batchId: "",
      date: new Date(),
      duration: 60,
      meetingLink: "",
    });
  };

  const cancelMeeting = (meetingId) => {
    setMeetings(
      meetings.map((meeting) =>
        meeting.id === meetingId ? { ...meeting, status: "canceled" } : meeting
      )
    );
  };

  const completeMeeting = (meetingId) => {
    setMeetings(
      meetings.map((meeting) =>
        meeting.id === meetingId ? { ...meeting, status: "completed" } : meeting
      )
    );
  };

  const sendReminder = (meetingId) => {
    alert("Reminder sent to all trainees!");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Meeting Management</h1>
            <p className="text-gray-600">Schedule and manage training sessions</p>
          </div>
          <button
            className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            onClick={() => setShowCreateModal(true)}
          >
            <FiPlus /> Schedule Meeting
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Batch</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedBatchId}
                onChange={(e) => setSelectedBatchId(e.target.value)}
              >
                <option value="">All Batches</option>
                {mockBatches.map((batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.name} ({batch.trainees.length} trainees)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Status</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Meetings</option>
                <option value="upcoming">Upcoming</option>
                <option value="past">Past</option>
                <option value="canceled">Canceled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Meetings List */}
        <div className="space-y-4">
          {filteredMeetings.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="text-gray-400 mb-4">
                <FiCalendar className="inline-block text-4xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-700">No meetings found</h3>
              <p className="text-gray-500 mt-1">Schedule a new meeting to get started</p>
              <button
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 mx-auto transition-colors"
                onClick={() => setShowCreateModal(true)}
              >
                <FiPlus /> Schedule Meeting
              </button>
            </div>
          ) : (
            filteredMeetings.map((meeting) => {
              const batch = mockBatches.find((b) => b.id === meeting.batchId);
              return (
                <div
                  key={meeting.id}
                  className={`bg-white rounded-xl shadow-sm overflow-hidden ${
                    meeting.status === "canceled" ? "opacity-75" : ""
                  }`}
                >
                  <div className="p-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${
                            meeting.status === "completed" 
                              ? "bg-green-100 text-green-600" 
                              : meeting.status === "canceled" 
                                ? "bg-red-100 text-red-600" 
                                : "bg-blue-100 text-blue-600"
                          }`}>
                            {/* <FiCalendar className="text-lg" /> */}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-gray-800">{meeting.title}</h3>
                            {meeting.description && (
                              <p className="text-gray-600 mt-1">{meeting.description}</p>
                            )}
                            <div className="flex flex-wrap gap-4 mt-3">
                              <span className="flex items-center gap-2 text-sm text-gray-500">
                                <FiClock className="text-gray-400" />
                                {format(meeting.date, "MMM d, yyyy 'at' h:mm a")}
                              </span>
                              <span className="flex items-center gap-2 text-sm text-gray-500">
                                <FiUsers className="text-gray-400" />
                                {batch?.name || "No batch selected"}
                              </span>
                              <span className="flex items-center gap-2 text-sm text-gray-500">
                                <FiClock className="text-gray-400" />
                                {meeting.duration} minutes
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        {meeting.status === "scheduled" && (
                          <>
                            <a
                              href={meeting.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-sm transition-colors"
                            >
                              {/* <FiVideo />  */}
                              Join
                            </a>
                            <button
                              onClick={() => sendReminder(meeting.id)}
                              className="flex items-center gap-2 bg-green-50 hover:bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm transition-colors"
                            >
                              {/* <FiSend />  */}
                              Remind
                            </button>
                            <button
                              onClick={() => completeMeeting(meeting.id)}
                              className="flex items-center gap-2 bg-purple-50 hover:bg-purple-100 text-purple-700 px-3 py-2 rounded-lg text-sm transition-colors"
                            >
                              {/* <FiCheckCircle />  */}
                              Complete
                            </button>
                            <button
                              onClick={() => cancelMeeting(meeting.id)}
                              className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 px-3 py-2 rounded-lg text-sm transition-colors"
                            >
                              {/* <FiXCircle />  */}
                              Cancel
                            </button>
                          </>
                        )}
                        {meeting.status === "completed" && (
                          <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm">
                            {/* <FiCheckCircle /> */}
                             Completed
                          </span>
                        )}
                        {meeting.status === "canceled" && (
                          <span className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-3 py-2 rounded-lg text-sm">
                            {/* <FiXCircle /> */}
                             Canceled
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Create Meeting Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Schedule New Meeting</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <FiXCircle className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title*</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={newMeeting.title}
                    onChange={(e) =>
                      setNewMeeting({ ...newMeeting, title: e.target.value })
                    }
                    placeholder="Meeting title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={newMeeting.description}
                    onChange={(e) =>
                      setNewMeeting({ ...newMeeting, description: e.target.value })
                    }
                    placeholder="Meeting description"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Batch*</label>
                  <select
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={newMeeting.batchId}
                    onChange={(e) =>
                      setNewMeeting({ ...newMeeting, batchId: e.target.value })
                    }
                  >
                    <option value="">Select batch</option>
                    {mockBatches.map((batch) => (
                      <option key={batch.id} value={batch.id}>
                        {batch.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time*</label>
                  <input
                    type="datetime-local"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={format(newMeeting.date, "yyyy-MM-dd'T'HH:mm")}
                    onChange={(e) =>
                      setNewMeeting({
                        ...newMeeting,
                        date: new Date(e.target.value),
                      })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)*</label>
                  <input
                    type="number"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={newMeeting.duration}
                    onChange={(e) =>
                      setNewMeeting({
                        ...newMeeting,
                        duration: parseInt(e.target.value) || 0,
                      })
                    }
                    min="15"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Link*</label>
                  <input
                    type="url"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={newMeeting.meetingLink}
                    onChange={(e) =>
                      setNewMeeting({ ...newMeeting, meetingLink: e.target.value })
                    }
                    placeholder="https://zoom.us/j/..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg transition-colors"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                  onClick={handleCreateMeeting}
                >
                  Schedule Meeting
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Meetings;