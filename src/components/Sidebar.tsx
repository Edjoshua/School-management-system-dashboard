import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Users,
  BookOpen,
  Layers,
  Receipt,
  Calendar,
  ClipboardList,
  CalendarDays,
  Clock,
  FileEdit,
  Settings,
  Lock,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/" },
  { title: "Results", icon: FileText, path: "/results" },
  { title: "Teachers", icon: Users, path: "/teachers" },
  { title: "Homework", icon: BookOpen, path: "/homework" },
  { title: "Subjects", icon: Layers, path: "/subjects" },
  { title: "Invoices", icon: Receipt, path: "/invoices" },
  { title: "Holiday", icon: Calendar, path: "/holiday" },
  { title: "Exam list", icon: ClipboardList, path: "/exam-list" },
  { title: "Events", icon: CalendarDays, path: "/events" },
  { title: "Time Table", icon: Clock, path: "/timetable" },
  { title: "Blogs", icon: FileEdit, path: "/blogs" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

const Sidebar = () => {
  return (
    <aside className="h-screen w-64 bg-primary flex flex-col sticky top-0">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-foreground tracking-wider">
          DASHBOARD
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-4 mb-2">
          <p className="text-xs font-medium text-sidebar-foreground/60 uppercase tracking-wider">
            Main Menu
          </p>
        </div>
        
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground transition-all duration-200",
                    isActive
                      ? "bg-sidebar-accent font-medium"
                      : "hover:bg-sidebar-accent/50"
                  )
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.title}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="px-4 mt-6 mb-2">
          <p className="text-xs font-medium text-sidebar-foreground/60 uppercase tracking-wider">
            Pages
          </p>
        </div>

        <ul className="space-y-1 px-3">
          <li>
            <NavLink
              to="/authentication"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all duration-200"
            >
              <Lock className="w-5 h-5" />
              <span className="text-sm">Authentication</span>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
