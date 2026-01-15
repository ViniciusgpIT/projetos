
import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class ToastComponent {
  // Injeta o serviço de toast
  private toastService = inject(ToastService);
  // Obtém os toasts ativos do serviço
  toasts = this.toastService.toasts;

  // Função para remover um toast
  removeToast(toast: any) {
    this.toastService.remove(toast);
  }
  
  // Mapeia os tipos de toast para classes de cor do Tailwind
  toastColors = computed(() => {
    return {
      success: 'bg-green-500',
      error: 'bg-red-600',
      warning: 'bg-yellow-500',
      info: 'bg-blue-500'
    };
  });
}
