import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const Authentication = () => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-4">Authentication</h1>
            <p className="text-muted-foreground">Manage user authentication and access control.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Authentication;
