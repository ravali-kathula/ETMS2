import React, { useState } from "react";
import {
  CheckCircle2,
  Users,
  BarChart2,
  Bell,
  MessageSquare,
  Clock,
  AlertCircle,
  ChevronRight,
  FileText,
  BookOpen,
  Award,
  MoreVertical,
  ArrowUp,
  ArrowDown,
  X,
  Plus,
  Trash2,
} from "lucide-react";

// Modal Component
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md mx-auto shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

// Dashboard Widget Component
const DashboardWidget = ({
  title,
  value,
  subtitle,
  trend,
  className = "",
}) => {
  return (
    <div className={`bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">{value}</h3>
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center">
          <span
            className={`inline-flex items-center text-sm font-medium ${
              trend.value > 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {trend.value > 0 ? (
              <ArrowUp className="h-4 w-4 mr-1" />
            ) : (
              <ArrowDown className="h-4 w-4 mr-1" />
            )}
            {Math.abs(trend.value)}%
          </span>
          <span className="ml-2 text-xs text-gray-500">{trend.label}</span>
        </div>
      )}
    </div>
  );
};

// Form Input Component
const FormInput = ({ label, type = "text", value, onChange, placeholder, required = false }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        required={required}
      />
    </div>
  );
};

// Form Textarea Component
const FormTextarea = ({ label, value, onChange, placeholder, rows = 3, required = false }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        required={required}
      />
    </div>
  );
};

// Form Select Component
const FormSelect = ({ label, value, onChange, options, required = false }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <select
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        required={required}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

const Dashboard = () => {
  // State for modals
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  
  // State for form data
  const [batchForm, setBatchForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    maxStudents: "",
    course: "",
  });
  
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    batch: "",
    priority: "medium",
  });
  
  const [sessionForm, setSessionForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    duration: "60",
    batch: "",
  });
  
  // Sample data arrays
  const [batches, setBatches] = useState([
    { id: 1, title: "Frontend Development", students: 28, time: "Today 2:00 PM", progress: 75 },
    { id: 2, title: "Backend Development", students: 24, time: "Tomorrow 10:00 AM", progress: 40 },
    { id: 3, title: "Full Stack Project", students: 20, time: "Tomorrow 4:00 PM", progress: 90 },
  ]);
  
  const [tasks, setTasks] = useState([
    { id: 1, title: "React fundamentals quiz", dueDate: "2023-06-15", batch: "Frontend Development", priority: "high", completed: false },
    { id: 2, title: "Node.js assignment", dueDate: "2023-06-20", batch: "Backend Development", priority: "medium", completed: false },
    { id: 3, title: "Project review", dueDate: "2023-06-25", batch: "Full Stack Project", priority: "low", completed: true },
  ]);
  
  const [sessions, setSessions] = useState([
    { id: 1, title: "React Hooks", date: "2023-06-15", time: "10:00", duration: 90, batch: "Frontend Development" },
    { id: 2, title: "API Design", date: "2023-06-16", time: "14:00", duration: 60, batch: "Backend Development" },
    { id: 3, title: "Project Presentation", date: "2023-06-20", time: "11:00", duration: 120, batch: "Full Stack Project" },
  ]);

  const notifications = [
    { id: 1, title: "New batch assignment", message: "Web Development Batch #23", time: "2h ago", type: "info" },
    { id: 2, title: "Task deadline", message: "React fundamentals quiz due tomorrow", time: "4h ago", type: "warning" },
    { id: 3, title: "Project submitted", message: "John Doe submitted portfolio", time: "6h ago", type: "success" },
  ];

  const studentQueries = [
    { id: 1, student: "Sarah Wilson", query: "React hooks help needed", time: "30m ago", priority: "high" },
    { id: 2, student: "Mike Johnson", query: "JavaScript async/await", time: "1h ago", priority: "medium" },
    { id: 3, student: "Emily Chen", query: "CSS Grid questions", time: "2h ago", priority: "low" },
  ];

  // Options for form selects
  const batchOptions = batches.map(batch => ({ value: batch.id, label: batch.title }));
  const priorityOptions = [
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
  ];
  const durationOptions = [
    { value: "30", label: "30 minutes" },
    { value: "60", label: "1 hour" },
    { value: "90", label: "1.5 hours" },
    { value: "120", label: "2 hours" },
  ];

  // Handler functions
  const handleBatchSubmit = (e) => {
    e.preventDefault();
    const newBatch = {
      id: batches.length + 1,
      title: batchForm.title,
      students: 0,
      time: new Date(batchForm.startDate).toLocaleDateString(),
      progress: 0
    };
    setBatches([...batches, newBatch]);
    setIsBatchModalOpen(false);
    setBatchForm({ title: "", description: "", startDate: "", endDate: "", maxStudents: "", course: "" });
  };

  const handleTaskSubmit = (e) => {
    e.preventDefault();
    const batchTitle = batches.find(b => b.id === parseInt(taskForm.batch))?.title || "";
    const newTask = {
      id: tasks.length + 1,
      title: taskForm.title,
      dueDate: taskForm.dueDate,
      batch: batchTitle,
      priority: taskForm.priority,
      completed: false
    };
    setTasks([...tasks, newTask]);
    setIsTaskModalOpen(false);
    setTaskForm({ title: "", description: "", dueDate: "", batch: "", priority: "medium" });
  };

  const handleSessionSubmit = (e) => {
    e.preventDefault();
    const batchTitle = batches.find(b => b.id === parseInt(sessionForm.batch))?.title || "";
    const newSession = {
      id: sessions.length + 1,
      title: sessionForm.title,
      date: sessionForm.date,
      time: sessionForm.time,
      duration: parseInt(sessionForm.duration),
      batch: batchTitle
    };
    setSessions([...sessions, newSession]);
    setIsSessionModalOpen(false);
    setSessionForm({ title: "", description: "", date: "", time: "", duration: "60", batch: "" });
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const deleteSession = (sessionId) => {
    setSessions(sessions.filter(session => session.id !== sessionId));
  };

  const getBadgeColor = (priority) => {
    const colors = {
      high: "bg-red-100 text-red-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-gray-100 text-gray-800"
    };
    return colors[priority] || "bg-gray-100 text-gray-800";
  };

  const getNotificationIcon = (type) => {
    const icons = {
      warning: <AlertCircle className="h-5 w-5 text-yellow-500" />,
      success: <CheckCircle2 className="h-5 w-5 text-green-500" />,
      info: <Bell className="h-5 w-5 text-blue-500" />
    };
    return icons[type] || <Bell className="h-5 w-5 text-blue-500" />;
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 75) return "bg-green-500";
    if (percentage >= 50) return "bg-blue-500";
    if (percentage >= 25) return "bg-yellow-500";
    return "bg-red-500";
  };

  // Calculate stats for dashboard widgets
  const completedSessions = sessions.filter(session => {
    const sessionDate = new Date(`${session.date}T${session.time}`);
    return sessionDate < new Date();
  }).length;

  const upcomingSessions = sessions.filter(session => {
    const sessionDate = new Date(`${session.date}T${session.time}`);
    return sessionDate >= new Date();
  }).length;

  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.filter(task => !task.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-gray-900">Trainer Dashboard</h1>
            <p className="text-sm text-gray-600">
              Welcome back! Here's your overview for {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardWidget 
            title="Today's Sessions" 
            value={upcomingSessions} 
            subtitle={`${completedSessions} completed, ${upcomingSessions} upcoming`} 
            trend={{ value: 15, label: "vs last week" }}
          />
          <DashboardWidget 
            title="Tasks Overview" 
            value={tasks.length} 
            subtitle={`${completedTasks} completed, ${pendingTasks} pending`} 
            trend={{ value: -5, label: "vs last week" }}
            className="border-l-4 border-blue-500"
          />
          <DashboardWidget 
            title="Active Batches" 
            value={batches.length} 
            subtitle={`${batches.reduce((sum, batch) => sum + batch.students, 0)} total students`} 
            trend={{ value: 8, label: "vs last month" }}
          />
          <DashboardWidget 
            title="Performance" 
            value="92%" 
            subtitle="Student satisfaction" 
            trend={{ value: 3, label: "vs last month" }}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Upcoming Batches and Tasks */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Batches */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Upcoming Batches</h2>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setIsBatchModalOpen(true)}
                    className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    <Plus className="h-4 w-4 mr-1" /> Add Batch
                  </button>
                  <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                    View all <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                {batches.map((batch) => (
                  <div key={batch.id} className="rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-all">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-gray-900">{batch.title}</h3>
                        <p className="mt-1 text-sm text-gray-600">{batch.students} students enrolled</p>
                      </div>
                      <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-800">
                        {batch.time}
                      </span>
                    </div>
                    <div className="mt-4">
                      <div className="mb-1 flex justify-between text-sm text-gray-500">
                        <span>Course Progress</span>
                        <span>{batch.progress}% completed</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div
                          className={`h-2 rounded-full ${getProgressColor(batch.progress)}`}
                          style={{ width: `${batch.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tasks Section */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Tasks</h2>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setIsTaskModalOpen(true)}
                    className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    <Plus className="h-4 w-4 mr-1" /> Add Task
                  </button>
                  <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                    View all <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-all">
                    <div className="flex items-center">
                      <button 
                        onClick={() => toggleTaskCompletion(task.id)}
                        className={`mr-4 rounded-full border-2 ${task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'}`}
                      >
                        <CheckCircle2 className="h-5 w-5" />
                      </button>
                      <div>
                        <h3 className={`text-base font-semibold ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                          {task.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Due: {new Date(task.dueDate).toLocaleDateString()} | {task.batch}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getBadgeColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <button 
                        onClick={() => deleteTask(task.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notifications and Quick Actions */}
          <div className="space-y-6">
            {/* Notifications */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
                <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                  View all <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
              </div>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className="flex items-start gap-3 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                    <div className="mt-0.5 flex-shrink-0">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 truncate">{notification.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                      <div className="mt-2 flex items-center text-xs text-gray-500">
                        {/* <Clock className="mr-1 h-3 w-3" /> */}
                        {notification.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Sessions */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Upcoming Sessions</h2>
                <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                  View all <ChevronRight className="ml-1 h-4 w-4" />
                </button>
              </div>
              <div className="space-y-4">
                {sessions.map((session) => (
                  <div key={session.id} className="rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-all">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-gray-900">{session.title}</h3>
                        <p className="mt-1 text-sm text-gray-600">{session.batch}</p>
                      </div>
                      <button 
                        onClick={() => deleteSession(session.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center text-sm text-gray-500">
                      <Clock className="mr-1 h-4 w-4" />
                      {new Date(session.date).toLocaleDateString()} at {session.time} ({session.duration} mins)
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setIsTaskModalOpen(true)}
                  className="flex flex-col items-center justify-center rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-5 w-5 text-blue-600 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Create Task</span>
                </button>
                <button className="flex flex-col items-center justify-center rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                  <BookOpen className="h-5 w-5 text-blue-600 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Add Material</span>
                </button>
                <button className="flex flex-col items-center justify-center rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                  <MessageSquare className="h-5 w-5 text-blue-600 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Send Announcement</span>
                </button>
                <button 
                  onClick={() => setIsBatchModalOpen(true)}
                  className="flex flex-col items-center justify-center rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors"
                >
                  <Award className="h-5 w-5 text-blue-600 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Create Batch</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Student Queries */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Recent Student Queries</h2>
            <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
              View all <ChevronRight className="ml-1 h-4 w-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Query
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time
                  </th>
                  <th scope="col" className="relative px-4 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {studentQueries.map((query) => (
                  <tr key={query.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{query.student}</div>
                    </td>
                    <td className="px-4 py-4 max-w-xs">
                      <div className="text-sm text-gray-600 truncate">{query.query}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getBadgeColor(query.priority)}`}>
                        {query.priority}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                      {query.time}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create Batch Modal */}
      <Modal 
        isOpen={isBatchModalOpen} 
        onClose={() => setIsBatchModalOpen(false)}
        title="Create New Batch"
      >
        <form onSubmit={handleBatchSubmit}>
          <FormInput
            label="Batch Title"
            value={batchForm.title}
            onChange={(e) => setBatchForm({...batchForm, title: e.target.value})}
            placeholder="e.g., Web Development Batch #24"
            required
          />
          <FormTextarea
            label="Description"
            value={batchForm.description}
            onChange={(e) => setBatchForm({...batchForm, description: e.target.value})}
            placeholder="Describe the batch content and objectives"
          />
          <div className="grid grid-cols-2 gap-4 mb-4">
            <FormInput
              label="Start Date"
              type="date"
              value={batchForm.startDate}
              onChange={(e) => setBatchForm({...batchForm, startDate: e.target.value})}
              required
            />
            <FormInput
              label="End Date"
              type="date"
              value={batchForm.endDate}
              onChange={(e) => setBatchForm({...batchForm, endDate: e.target.value})}
              required
            />
          </div>
          <FormInput
            label="Maximum Students"
            type="number"
            value={batchForm.maxStudents}
            onChange={(e) => setBatchForm({...batchForm, maxStudents: e.target.value})}
            placeholder="e.g., 30"
            required
          />
          <FormInput
            label="Course"
            value={batchForm.course}
            onChange={(e) => setBatchForm({...batchForm, course: e.target.value})}
            placeholder="e.g., Full Stack Web Development"
            required
          />
          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsBatchModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Create Batch
            </button>
          </div>
        </form>
      </Modal>

      {/* Create Task Modal */}
      <Modal 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)}
        title="Create New Task"
      >
        <form onSubmit={handleTaskSubmit}>
          <FormInput
            label="Task Title"
            value={taskForm.title}
            onChange={(e) => setTaskForm({...taskForm, title: e.target.value})}
            placeholder="e.g., React fundamentals quiz"
            required
          />
          <FormTextarea
            label="Description"
            value={taskForm.description}
            onChange={(e) => setTaskForm({...taskForm, description: e.target.value})}
            placeholder="Describe the task requirements"
          />
          <FormInput
            label="Due Date"
            type="date"
            value={taskForm.dueDate}
            onChange={(e) => setTaskForm({...taskForm, dueDate: e.target.value})}
            required
          />
          <FormSelect
            label="Batch"
            value={taskForm.batch}
            onChange={(e) => setTaskForm({...taskForm, batch: e.target.value})}
            options={batchOptions}
            required
          />
          <FormSelect
            label="Priority"
            value={taskForm.priority}
            onChange={(e) => setTaskForm({...taskForm, priority: e.target.value})}
            options={priorityOptions}
            required
          />
          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsTaskModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Create Task
            </button>
          </div>
        </form>
      </Modal>

      {/* Create Session Modal */}
      <Modal 
        isOpen={isSessionModalOpen} 
        onClose={() => setIsSessionModalOpen(false)}
        title="Create New Session"
      >
        <form onSubmit={handleSessionSubmit}>
          <FormInput
            label="Session Title"
            value={sessionForm.title}
            onChange={(e) => setSessionForm({...sessionForm, title: e.target.value})}
            placeholder="e.g., React Hooks Deep Dive"
            required
          />
          <FormTextarea
            label="Description"
            value={sessionForm.description}
            onChange={(e) => setSessionForm({...sessionForm, description: e.target.value})}
            placeholder="Describe the session content"
          />
          <div className="grid grid-cols-2 gap-4 mb-4">
            <FormInput
              label="Date"
              type="date"
              value={sessionForm.date}
              onChange={(e) => setSessionForm({...sessionForm, date: e.target.value})}
              required
            />
            <FormInput
              label="Time"
              type="time"
              value={sessionForm.time}
              onChange={(e) => setSessionForm({...sessionForm, time: e.target.value})}
              required
            />
          </div>
          <FormSelect
            label="Duration"
            value={sessionForm.duration}
            onChange={(e) => setSessionForm({...sessionForm, duration: e.target.value})}
            options={durationOptions}
            required
          />
          <FormSelect
            label="Batch"
            value={sessionForm.batch}
            onChange={(e) => setSessionForm({...sessionForm, batch: e.target.value})}
            options={batchOptions}
            required
          />
          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsSessionModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Create Session
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Dashboard;