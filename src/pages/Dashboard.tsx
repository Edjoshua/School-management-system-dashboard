import { Card } from "@/components/ui/card";
import DashboardCard from "@/components/DashboardCard";
import ActivityCard from "@/components/ActivityCard";
import CourseGrades from "@/components/CourseGrades";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Award, DollarSign, BookCheck, MoreVertical } from "lucide-react";
import studentProfile from "@/assets/student-profile.jpg";

const cgpaData = [
  { point: 0, semester1: 3.2, semester2: 2.3 },
  { point: 100, semester1: 3.5, semester2: 3.0 },
  { point: 200, semester1: 4.7, semester2: 3.8 },
  { point: 300, semester1: 3.5, semester2: 2.6 },
  { point: 400, semester1: 3.0, semester2: 2.7 },
  { point: 500, semester1: 3.8, semester2: 2.3 },
];

const classAttendanceData = [
  { week: "week 1", morning: 400, afternoon: 300 },
  { week: "week 2", morning: 600, afternoon: 350 },
  { week: "week 3", morning: 550, afternoon: 350 },
  { week: "week 4", morning: 600, afternoon: 650 },
  { week: "week 5", morning: 550, afternoon: 350 },
  { week: "week 6", morning: 600, afternoon: 350 },
];

const activities = [
  {
    id: 1,
    title: '1st place in "School Debate"',
    description: 'Jocelyn Ann won 1st place in "Debate"',
    time: "1 Day ago",
    icon: "🏆",
    color: "bg-green-100",
  },
  {
    id: 2,
    title: '1st place in "Chess"',
    description: 'Jocelyn Ann won 1st place in "Chess"',
    time: "4 Days ago",
    icon: "♟️",
    color: "bg-yellow-100",
  },
  {
    id: 3,
    title: '1st place in "Hackerton Event"',
    description: 'Jocelyn Ann won 1st place in "Event"',
    time: "1 Week ago",
    icon: "🏆",
    color: "bg-green-100",
  },
  {
    id: 4,
    title: '1st place in "Science Fair"',
    description: 'Jocelyn Ann won 1st place in "Science Fair"',
    time: "2 Weeks ago",
    icon: "⚗️",
    color: "bg-yellow-100",
  },
];

const courses = [
  { id: 1, name: "CSC 101 Introduction to Computer Science", grade: 68 },
  { id: 2, name: "CSC 301 Introduction to Database Management", grade: 78 },
  { id: 3, name: "CSC 201 Introduction to Python", grade: 78 },
  { id: 4, name: "CSC 203 Introduction to Javascript", grade: 90 },
  { id: 5, name: "CSC 302 Introduction to JSON", grade: 90 },
  { id: 6, name: "CSC 103 Introduction to CSS", grade: 99 },
  { id: 7, name: "CSC 106 Introduction to User Interface Design", grade: 99 },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen">
      {/* Welcome Section */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Welcome Mr Jocelyn</h1>
        <span className="text-sm text-muted-foreground">Home</span>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <DashboardCard
          title="Student ID"
          subtitle="Jocelyn Ann"
          value="178430163"
          image={studentProfile}
        />
        <DashboardCard
          title="Awards"
          value="26"
          iconElement={
            <div className="text-4xl">🏆</div>
          }
        />
        <DashboardCard
          title="Fees(Paid)"
          value="$6000"
          iconElement={
            <div className="w-14 h-14 rounded-full bg-yellow-400 flex items-center justify-center">
              <DollarSign className="w-7 h-7 text-white" />
            </div>
          }
        />
        <DashboardCard
          title="Classes attended"
          value="125/125"
          iconElement={
            <div className="text-4xl">📚</div>
          }
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* CGPA Overview */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">CGPA Overview</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-1))]"></div>
                <span className="text-xs text-muted-foreground">Seamster 1</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-2))]"></div>
                <span className="text-xs text-muted-foreground">Seamster 2</span>
              </div>
              <button className="text-muted-foreground hover:text-foreground">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={cgpaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="point"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                domain={[2, 5]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Line
                type="monotone"
                dataKey="semester1"
                stroke="hsl(var(--chart-1))"
                strokeWidth={3}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="semester2"
                stroke="hsl(var(--chart-2))"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Number of Classes Attended */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Number of Classes Attended</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-3))]"></div>
                <span className="text-xs text-muted-foreground">Morning</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-2))]"></div>
                <span className="text-xs text-muted-foreground">Afternoon</span>
              </div>
              <button className="text-muted-foreground hover:text-foreground">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={classAttendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="week"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                domain={[0, 800]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Bar dataKey="morning" fill="hsl(var(--chart-3))" radius={[8, 8, 0, 0]} />
              <Bar dataKey="afternoon" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Activity and Grades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityCard activities={activities} />
        <CourseGrades courses={courses} />
      </div>
    </div>
  );
};

export default Dashboard;
