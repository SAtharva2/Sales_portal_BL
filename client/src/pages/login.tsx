import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, ChevronRight, Lock, Users } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("sales@nbfc.com");
  const [secureKey, setSecureKey] = useState("NBFC-SEC-8472-9103-KM92-X");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      login(email);
      setIsLoading(false);
    }, 800);
  };

  const loginOptions = [
    {
      role: "Sales Executive",
      email: "sales@nbfc.com",
      description: "Access Lead Wizard & Dashboard",
      icon: Users,
      color: "blue"
    },
    {
      role: "Sales Manager",
      email: "manager@nbfc.com",
      description: "Manage Team & Hierarchy",
      icon: ShieldCheck,
      color: "emerald"
    },
    {
      role: "System Admin",
      email: "admin@nbfc.com",
      description: "Full Command Center Access",
      icon: Lock,
      color: "indigo"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-sans">
      {/* Left Side - Hero/Brand */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#004499]">
        <div className="absolute inset-0 bg-[#004499]/90 mix-blend-multiply z-10" />
        <div className="relative z-20 flex flex-col justify-between p-12 h-full text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded flex items-center justify-center border border-white/20">
              <ShieldCheck className="text-white" />
            </div>
            <span className="font-heading font-bold text-2xl tracking-tight">SalesAssure</span>
          </div>
          
          <div className="max-w-md">
            <h1 className="font-heading text-5xl font-bold mb-6 leading-tight">
              The Future of <br />
              <span className="text-blue-200">NBFC Sales</span>
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              Empowering sales teams with precision tools, real-time analytics, and bank-grade security.
            </p>
          </div>

          <div className="text-sm text-blue-200">
            © 2024 NBFC Enterprise Portal
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-2">Portal Access</h2>
            <p className="text-slate-500">Select your role to continue</p>
          </div>

          <div className="grid gap-4">
            {loginOptions.map((option) => (
              <button
                key={option.role}
                type="button"
                onClick={() => {
                  setEmail(option.email);
                  // Brief delay to show selection before auto-submitting
                  setTimeout(() => {
                    const form = document.querySelector('form');
                    form?.requestSubmit();
                  }, 150);
                }}
                className={`group relative flex items-start gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                  email === option.email 
                    ? "border-[#004499] bg-blue-50/50 shadow-md" 
                    : "border-slate-100 hover:border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className={`p-2 rounded-lg transition-colors ${
                  email === option.email ? "bg-[#004499] text-white" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                }`}>
                  <option.icon size={20} />
                </div>
                <div className="flex-1">
                  <p className={`font-bold transition-colors ${
                    email === option.email ? "text-[#004499]" : "text-slate-900"
                  }`}>{option.role}</p>
                  <p className="text-sm text-slate-500">{option.description}</p>
                </div>
                {email === option.email && (
                  <div className="absolute top-4 right-4">
                    <div className="w-2 h-2 bg-[#004499] rounded-full animate-pulse"></div>
                  </div>
                )}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-6 pt-2">
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                <ShieldCheck size={18} />
              </div>
              <Input
                type="text"
                placeholder="Management Secure Key"
                value={secureKey}
                onChange={(e) => setSecureKey(e.target.value)}
                className="pl-10 h-12 bg-slate-50 border-slate-200 focus:ring-[#004499] rounded-lg"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 bg-[#004499] hover:bg-[#003377] text-white font-bold rounded-lg transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-blue-900/20"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2 justify-center">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Authenticating...
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  Access Portal
                  <ChevronRight size={18} />
                </div>
              )}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">
              Secured by NBFC Enterprise-Grade Encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
