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
  Menu,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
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

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ open = false, onClose }: SidebarProps) => {
  return (
    <>
      {/* Dark backdrop behind the drawer (small screens only) */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        className={cn(
          "h-screen w-64 bg-primary flex flex-col shrink-0",
          // Small screens: slide-out drawer
          "fixed top-0 left-0 z-[60] transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:sticky lg:z-auto lg:translate-x-0"
        )}
      >
        <div className="p-6 border-b border-sidebar-border flex items-center justify-between">
          <h1 className="text-2xl font-bold text-sidebar-foreground tracking-wider">
            DASHBOARD
          </h1>
          {/* Close button (small screens only) */}
           <Button
    variant="ghost"
    size="icon"
    className="lg:hidden shrink-0"
    // onClick={onMenuClick}
    aria-label="Open menu"
  >
    <Menu className="w-5 h-5" />
  </Button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="lg:hidden rounded-lg p-1.5 text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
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
                  onClick={onClose}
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
                onClick={onClose}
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
    </>
  );
};

export default Sidebar;