import * as React from "react"

type ToastProps = {
  title?: string
  description?: string
  variant?: "default" | "destructive"
}

// Simple toast hook for demo purposes
export function useToast() {
  const toast = React.useCallback(({ title, description, variant }: ToastProps) => {
    // In a real app, this would show a proper toast notification
    const message = `${title ? title + ': ' : ''}${description || ''}`;
    if (variant === "destructive") {
      console.error(message);
      alert(`Ошибка: ${message}`);
    } else {
      console.log(message);
      alert(message);
    }
  }, []);

  return { toast };
}