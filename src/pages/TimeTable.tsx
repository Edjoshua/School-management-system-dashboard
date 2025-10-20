import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const TimeTable = () => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-4">Time Table</h1>
            <p className="text-muted-foreground">View class schedules and timetables.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TimeTable;
