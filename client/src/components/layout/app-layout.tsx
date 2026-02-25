import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { 
  LogOut, 
  Bell, 
  User as UserIcon,
  LayoutDashboard,
  ClipboardList,
  ShieldCheck
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const isAdmin = user?.email === "admin@nbfc.com" || user?.email?.includes("admin") || user?.role === "Manager";

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard", active: location === "/dashboard" },
    ...(isAdmin ? [{ label: "Admin Panel", icon: ShieldCheck, path: "/admin", active: location === "/admin" }] : []),
    { label: "Leads", icon: ClipboardList, path: "/leads/new", active: location === "/leads/new" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 h-16 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#004499] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold font-heading text-lg">S</span>
              </div>
              <span className="font-heading font-bold text-xl text-slate-900 tracking-tight">SalesAssure</span>
            </div>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <a className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    item.active 
                      ? "bg-slate-100 text-[#004499]" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}>
                    <div className="flex items-center gap-2">
                      <item.icon size={16} />
                      {item.label}
                    </div>
                  </a>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-[#004499]">
              <Bell size={20} />
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 pl-2 pr-4 hover:bg-slate-50 border border-transparent hover:border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-600">
                    <UserIcon size={16} />
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-slate-900 leading-none">{user?.email}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{isAdmin ? "Admin" : "Sales"}</p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-400">
          <p>&copy; 2024 SalesAssure NBFC. All rights reserved. Authorized access only.</p>
          <p className="mt-1">System Version 2.4.1 | Compliance Audited</p>
        </div>
      </footer>
    </div>
  );
}
