import { useState } from "react";
import { 
  Bell, Settings, Clock, CheckCircle, AlertCircle, Info, 
  MessageSquare, Users, BookOpen, Eye, EyeOff 
} from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Batch Assignment",
      message: "You've been assigned to supervise Frontend Development Batch #24 starting next week.",
      category: "batch",
      type: "info",
      timestamp: "2024-01-16T10:30:00Z",
      isRead: false,
    },
    {
      id: 2,
      title: "Student Query",
      message: "Sarah Wilson needs help with React hooks implementation in the portfolio project.",
      category: "student",
      type: "warning",
      timestamp: "2024-01-16T09:15:00Z",
      isRead: false,
    },
    {
      id: 3,
      title: "Task Deadline Reminder",
      message: "Your React Hooks quiz creation task is due tomorrow at 5:00 PM.",
      category: "task",
      type: "warning",
      timestamp: "2024-01-16T08:00:00Z",
      isRead: true,
    },
    {
      id: 4,
      title: "System Update",
      message: "The training platform will undergo maintenance this weekend from 2-4 AM.",
      category: "system",
      type: "info",
      timestamp: "2024-01-15T16:45:00Z",
      isRead: true,
    },
    {
      id: 5,
      title: "Student Achievement",
      message: "Mike Johnson successfully completed the JavaScript fundamentals assessment with 95% score.",
      category: "student",
      type: "success",
      timestamp: "2024-01-15T14:20:00Z",
      isRead: false,
    },
    {
      id: 6,
      title: "Batch Completion",
      message: "Web Design Batch #09 has successfully completed their final projects. Review required.",
      category: "batch",
      type: "success",
      timestamp: "2024-01-15T11:30:00Z",
      isRead: true,
    },
    {
      id: 7,
      title: "High Priority Query",
      message: "Emily Chen is stuck on a critical bug in her final project. Immediate assistance needed.",
      category: "student",
      type: "error",
      timestamp: "2024-01-15T09:45:00Z",
      isRead: false,
    },
    {
      id: 8,
      title: "New Course Material",
      message: "Advanced TypeScript course materials have been uploaded to your resources.",
      category: "system",
      type: "info",
      timestamp: "2024-01-14T15:10:00Z",
      isRead: true,
    },
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const toggleRead = (id) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === id ? { ...n, isRead: !n.isRead } : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    return days > 0 ? `${days} day${days > 1 ? 's' : ''} ago` :
           hours > 0 ? `${hours} hour${hours > 1 ? 's' : ''} ago` :
           'Just now';
  };

  const getIcon = (category) => {
    switch (category) {
      case "system": return  <Settings className="h-4 w-4" />
      ;
      case "student": return <MessageSquare className="h-4 w-4" />;
      case "batch": return <Users className="h-4 w-4" />;
      case "task": return <BookOpen className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "success": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "warning": return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case "error": return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const NotificationCard = ({ notification }) => (
    <div className={`border rounded-md p-4 mb-3 ${!notification.isRead ? 'border-blue-400 bg-blue-50' : 'border-gray-200'}`}>
      <div className="flex items-start gap-3">
        <div>{getTypeIcon(notification.type)}</div>
        <div className="flex-1">
          <div className="flex justify-between">
            <div>
              <h4 className="font-semibold text-sm flex items-center gap-2">
                {notification.title}
                {!notification.isRead && <span className="w-2 h-2 bg-blue-600 rounded-full" />}
              </h4>
              <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
              <div className="flex gap-4 mt-2 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  {getIcon(notification.category)}
                  <span className="capitalize">{notification.category}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatTimestamp(notification.timestamp)}
                </div>
              </div>
            </div>
            <button onClick={() => toggleRead(notification.id)} className="ml-2 text-gray-500 hover:text-black">
              {notification.isRead ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabs = (label, filterFn) => {
    const filtered = notifications.filter(filterFn);
    return (
      <div>
        <h2 className="text-lg font-bold mb-3">{label} ({filtered.length})</h2>
        {filtered.map(n => <NotificationCard key={n.id} notification={n} />)}
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-gray-500">Stay updated with important announcements</p>
        </div>
        <div className="flex gap-2">
          <button onClick={markAllAsRead} className="px-4 py-2 border rounded hover:bg-gray-100">Mark All as Read</button>
          <button className="px-4 py-2 border rounded hover:bg-gray-100 flex items-center gap-2">
            <Settings className="h-4 w-4" /> Settings
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="border rounded p-4 flex items-center gap-3">
          {/* <Bell className="h-6 w-6 text-blue-500" /> */}
          <div>
            <p className="text-2xl font-bold">{unreadCount}</p>
            <p className="text-sm text-gray-500">Unread</p>
          </div>
        </div>
        <div className="border rounded p-4 flex items-center gap-3">
          {/* <Settings className="h-6 w-6 text-blue-400" /> */}
          <div>
            <p className="text-2xl font-bold">{notifications.filter(n => n.category === "system").length}</p>
            <p className="text-sm text-gray-500">System</p>
          </div>
        </div>
        <div className="border rounded p-4 flex items-center gap-3">
          {/* <MessageSquare className="h-6 w-6 text-yellow-500" /> */}
          <div>
            <p className="text-2xl font-bold">{notifications.filter(n => n.category === "student").length}</p>
            <p className="text-sm text-gray-500">Student</p>
          </div>
        </div>
        <div className="border rounded p-4 flex items-center gap-3">
          {/* <Users className="h-6 w-6 text-green-500" /> */}
          <div>
            <p className="text-2xl font-bold">{notifications.filter(n => n.category === "batch").length}</p>
            <p className="text-sm text-gray-500">Batch</p>
          </div>
        </div>
      </div>

      {/* Tabbed Content (Simple) */}
      <div className="space-y-10">
        {renderTabs("All", () => true)}
        {renderTabs("System", n => n.category === "system")}
        {renderTabs("Student", n => n.category === "student")}
        {renderTabs("Batch", n => n.category === "batch")}
        {renderTabs("Task", n => n.category === "task")}
      </div>
    </div>
  );
};

export default Notifications; 
