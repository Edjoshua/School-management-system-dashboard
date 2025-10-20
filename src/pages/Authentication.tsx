import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import authBackground from "@/assets/auth-background.jpg";

const Authentication = () => {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Stub authentication - just navigate to dashboard
    console.log(`${activeTab === "login" ? "Logging in" : "Signing up"} with:`, email);
    navigate("/");
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${authBackground})` }}
    >
      {/* Blur overlay */}
      <div className="absolute inset-0 backdrop-blur-md bg-background/20" />
      
      {/* Auth Card */}
      <div className="relative w-full max-w-md bg-card rounded-3xl shadow-2xl overflow-hidden">
        {/* Tab Buttons */}
        <div className="flex">
          <button
            onClick={() => setActiveTab("signup")}
            className={`flex-1 py-4 text-base font-medium transition-all ${
              activeTab === "signup"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            } rounded-tl-3xl`}
          >
            Sign up
          </button>
          <button
            onClick={() => setActiveTab("login")}
            className={`flex-1 py-4 text-base font-medium transition-all ${
              activeTab === "login"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            } rounded-tr-3xl`}
          >
            Log in
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <h2 className="text-2xl font-semibold text-center text-foreground mb-8">
            {activeTab === "login" ? "Log in" : "Sign up"}
          </h2>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm text-muted-foreground">
              Email address
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 rounded-xl"
              placeholder="Enter your email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm text-muted-foreground">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-12 rounded-xl"
              placeholder="Enter your password"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 rounded-full text-base font-medium"
            size="lg"
          >
            {activeTab === "login" ? "Log in" : "Sign up"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Authentication;
