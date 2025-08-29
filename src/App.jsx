import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import TrainerLayout from "./pages/trainerlayout";
import Dashboard from "./components/Dashboard";
import TrainerProfile from "./components/Trainerprofile";
import TaskManagement from "./components/Taskmanagement";
import BatchManagement from "./components/Batchmanagement";
import Notifications from "./components/Notifications";
import Attendance from "./components/Attendacepage"; // ✅ Import Attendance Page
import NotFound from "./pages/notfound";
import Meetings from "./components/Meetings";

// ✅ Dummy providers (remove if using shadcn)
const TooltipProvider = ({ children }) => <>{children}</>;
const Toaster = () => null;
const Sonner = () => null;

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TrainerLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<TrainerProfile />} />
            <Route path="tasks" element={<TaskManagement />} />
            <Route path="batches" element={<BatchManagement />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="attendance" element={<Attendance />} /> {/* ✅ Added */}
            <Route path="meetings" element={<Meetings/>} />

          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
