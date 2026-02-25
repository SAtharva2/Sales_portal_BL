import React, { createContext, useContext, useState, useEffect } from "react";
import { useLocation } from "wouter";

interface User {
  id: string;
  name: string;
  role: "Sales Officer" | "Manager";
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [, setLocation] = useLocation();

  const login = (email: string) => {
    // Mock login logic
    let role: "Sales Officer" | "Manager" = "Sales Officer";
    let name = "Sales Executive";

    if (email === "admin@nbfc.com") {
      role = "Manager";
      name = "System Admin";
    } else if (email === "manager@nbfc.com") {
      role = "Manager";
      name = "Sales Manager";
    } else {
      name = "Sales Executive";
    }

    const mockUser: User = {
      id: "EMP-" + Math.floor(Math.random() * 1000),
      name: name,
      role: role,
      email: email,
    };
    setUser(mockUser);
    localStorage.setItem("sales_user", JSON.stringify(mockUser));
    setLocation(email === "admin@nbfc.com" || email === "manager@nbfc.com" ? "/admin" : "/dashboard");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sales_user");
    setLocation("/login");
  };

  // Check for existing session
  useEffect(() => {
    const saved = localStorage.getItem("sales_user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
