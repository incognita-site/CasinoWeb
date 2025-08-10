import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./components/ui/theme-provider";
import { Toaster } from "./components/ui/toaster";
import { Switch, Route } from "wouter";
import { TelegramAuthProvider, useTelegramAuth } from "./hooks/use-telegram-auth";
import LoginPage from "./pages/login";
import TelegramAdminDashboard from "./pages/telegram-admin";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: (failureCount, error: any) => {
        if (error?.status === 401) return false;
        return failureCount < 3;
      },
    },
  },
});

function AppContent() {
  const { isAuthorized, isAdmin, isLoading } = useTelegramAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthorized) {
    return <LoginPage />;
  }

  if (!isAdmin) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Доступ запрещён</h1>
          <p className="text-muted-foreground">У вас нет прав администратора</p>
        </div>
      </div>
    );
  }

  return <TelegramAdminDashboard />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="fortunebot-admin-theme">
        <TelegramAuthProvider>
          <AppContent />
          <Toaster />
        </TelegramAuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
