import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface Admin {
  id: string;
  username: string;
}

interface AuthContextType {
  admin: Admin | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, admin: Admin) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [token, setToken] = useState<string | null>(() => 
    localStorage.getItem('fortunebot-admin-token')
  );

  const { isLoading } = useQuery({
    queryKey: ["/api/auth/verify"],
    queryFn: () => apiRequest<{ admin: Admin }>("/api/auth/verify"),
    enabled: !!token,
    retry: false,
    onSuccess: (data) => {
      setAdmin(data.admin);
    },
    onError: () => {
      // Token is invalid, remove it
      localStorage.removeItem('fortunebot-admin-token');
      setToken(null);
      setAdmin(null);
    },
  });

  const login = (newToken: string, adminData: Admin) => {
    localStorage.setItem('fortunebot-admin-token', newToken);
    setToken(newToken);
    setAdmin(adminData);
    
    // Set token for future API requests
    const existingFetch = window.fetch;
    window.fetch = (input, init = {}) => {
      return existingFetch(input, {
        ...init,
        headers: {
          ...init.headers,
          Authorization: `Bearer ${newToken}`,
        },
      });
    };
  };

  const logout = () => {
    localStorage.removeItem('fortunebot-admin-token');
    setToken(null);
    setAdmin(null);
    
    // Reset fetch to not include auth header
    window.fetch = fetch;
  };

  useEffect(() => {
    if (token) {
      // Set up authenticated fetch
      const existingFetch = window.fetch;
      window.fetch = (input, init = {}) => {
        return existingFetch(input, {
          ...init,
          headers: {
            ...init.headers,
            Authorization: `Bearer ${token}`,
          },
        });
      };
    }
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated: !!admin,
        isLoading: isLoading && !!token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
