import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const Settings = () => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-4">Settings</h1>
            <p className="text-muted-foreground">Manage your account and application settings.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
