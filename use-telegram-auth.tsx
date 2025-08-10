import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
}

interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    user?: TelegramUser;
    chat_instance?: string;
    chat_type?: string;
    auth_date?: number;
    hash?: string;
  };
  platform: string;
  colorScheme: "light" | "dark";
  themeParams: any;
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  headerColor: string;
  backgroundColor: string;
  ready: () => void;
  expand: () => void;
  close: () => void;
  MainButton: {
    text: string;
    color: string;
    textColor: string;
    isVisible: boolean;
    isActive: boolean;
    isProgressVisible: boolean;
    setText: (text: string) => void;
    onClick: (callback: () => void) => void;
    show: () => void;
    hide: () => void;
    enable: () => void;
    disable: () => void;
    showProgress: (leaveActive?: boolean) => void;
    hideProgress: () => void;
  };
  BackButton: {
    isVisible: boolean;
    onClick: (callback: () => void) => void;
    show: () => void;
    hide: () => void;
  };
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

interface TelegramAuthContextType {
  tg: TelegramWebApp | null;
  user: TelegramUser | null;
  isAuthorized: boolean;
  isAdmin: boolean;
  isLoading: boolean;
}

const TelegramAuthContext = createContext<TelegramAuthContextType | undefined>(undefined);

// Замените на ваш Telegram ID
const ADMIN_TELEGRAM_ID = 1493346403;

export function TelegramAuthProvider({ children }: { children: ReactNode }) {
  const [tg, setTg] = useState<TelegramWebApp | null>(null);
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initTelegram = () => {
      if (window.Telegram?.WebApp) {
        const telegramApp = window.Telegram.WebApp;
        setTg(telegramApp);
        
        // Инициализация Telegram Web App
        telegramApp.ready();
        telegramApp.expand();
        
        // Получение данных пользователя
        if (telegramApp.initDataUnsafe?.user) {
          setUser(telegramApp.initDataUnsafe.user);
        }
        
        setIsLoading(false);
      } else {
        // Для разработки без Telegram - используем мок-данные
        console.warn("Telegram WebApp не найден. Используется режим разработки.");
        setUser({
          id: ADMIN_TELEGRAM_ID,
          first_name: "Админ",
          username: "admin"
        });
        setIsLoading(false);
      }
    };

    // Проверяем, загружен ли скрипт Telegram
    if (window.Telegram) {
      initTelegram();
    } else {
      // Загружаем скрипт Telegram Web App
      const script = document.createElement('script');
      script.src = 'https://telegram.org/js/telegram-web-app.js';
      script.async = true;
      script.onload = initTelegram;
      document.head.appendChild(script);
    }
  }, []);

  const isAuthorized = !!user;
  const isAdmin = user?.id === ADMIN_TELEGRAM_ID;

  return (
    <TelegramAuthContext.Provider
      value={{
        tg,
        user,
        isAuthorized,
        isAdmin,
        isLoading,
      }}
    >
      {children}
    </TelegramAuthContext.Provider>
  );
}

export function useTelegramAuth() {
  const context = useContext(TelegramAuthContext);
  if (context === undefined) {
    throw new Error("useTelegramAuth must be used within a TelegramAuthProvider");
  }
  return context;
}