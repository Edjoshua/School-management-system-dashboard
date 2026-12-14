import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
            <p className="text-2xl font-semibold mb-2">Page Not Found</p>
            <p className="text-muted-foreground mb-8">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <Button asChild size="lg">
              <a href="/" className="inline-flex items-center gap-2">
                <Home className="w-4 h-4" />
                Return to Dashboard
              </a>
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default NotFound;
