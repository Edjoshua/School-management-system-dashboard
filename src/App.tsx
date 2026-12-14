import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboradLayout";
import Dashboard from "./pages/Dashboard";
import Results from "./pages/Results";
import Teachers from "./pages/Teachers";
import Homework from "./pages/Homework";
import Subjects from "./pages/Subjects";
import Invoices from "./pages/Invoices";
import Holiday from "./pages/Holiday";
import ExamList from "./pages/ExamList";
import Events from "./pages/Events";
import TimeTable from "./pages/TimeTable";
import Blogs from "./pages/Blogs";
import Settings from "./pages/Settings";
import Authentication from "./pages/Authentication";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Pages WITH the sidebar and header */}
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/results" element={<Results />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/homework" element={<Homework />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/holiday" element={<Holiday />} />
            <Route path="/exam-list" element={<ExamList />} />
            <Route path="/events" element={<Events />} />
            <Route path="/timetable" element={<TimeTable />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Auth: no sidebar or header */}
          <Route path="/authentication" element={<Authentication />} />
          <Route path="/login" element={<Authentication />} />
          <Route path="/signup" element={<Authentication />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;