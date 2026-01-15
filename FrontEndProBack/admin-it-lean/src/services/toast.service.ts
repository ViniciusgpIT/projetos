import { Injectable, signal } from "@angular/core";

// Define o tipo de uma notificação de toast
export interface Toast {
  message: string;
  type: "success" | "error" | "warning" | "info";
  duration?: number;
}

@Injectable({ providedIn: "root" })
export class ToastService {
  // Signal que armazena a lista de toasts ativos
  toasts = signal<Toast[]>([]);

  // Adiciona um novo toast à lista
  show(message: string, type: Toast["type"], duration = 5000) {
    const newToast: Toast = { message, type, duration };
    this.toasts.update((currentToasts) => [...currentToasts, newToast]);

    // Remove o toast após a duração especificada
    setTimeout(() => this.remove(newToast), duration);
  }

  // Remove um toast da lista
  remove(toastToRemove: Toast) {
    this.toasts.update((currentToasts) =>
      currentToasts.filter((toast) => toast !== toastToRemove)
    );
  }

  // Métodos de atalho para tipos comuns de toast, agora com duração customizável
  success(message: string, duration?: number) {
    this.show(message, "success", duration);
  }
  error(message: string, duration?: number) {
    this.show(message, "error", duration);
  }
  warning(message: string, duration?: number) {
    this.show(message, "warning", duration);
  }
  info(message: string, duration?: number) {
    this.show(message, "info", duration);
  }
}
