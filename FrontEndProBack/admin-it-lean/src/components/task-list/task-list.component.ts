import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
  signal,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { finalize } from "rxjs";
import { Task } from "../../models/user.model";
import { TaskService } from "../../services/task.service";
import { ToastService } from "../../services/toast.service";

@Component({
  selector: "app-task-list",
  templateUrl: "./task-list.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
})
export class TaskListComponent implements OnInit {
  // Injeção de dependências
  private taskService = inject(TaskService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  // Signals para gerenciar o estado do componente
  tasks = signal<Task[]>([]);
  isLoading = signal(true);

  // Estado do modal
  isDeleteModalVisible = signal(false);
  selectedTask = signal<Task | null>(null);

  ngOnInit() {
    this.loadTasks();
  }

  // Carrega as tarefas da API
  loadTasks() {
    this.isLoading.set(true);
    this.taskService
      .getTasks()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (data) => this.tasks.set(data),
        error: () => this.toastService.error("Falha ao carregar tarefas."),
      });
  }

  // Abre o modal de confirmação para exclusão
  openDeleteModal(task: Task) {
    this.selectedTask.set(task);
    this.isDeleteModalVisible.set(true);
  }

  // Confirma e executa a exclusão da tarefa
  confirmDelete() {
    const taskToDelete = this.selectedTask();
    if (!taskToDelete) return;

    this.taskService.deleteTask(taskToDelete.id).subscribe({
      next: () => {
        this.toastService.success(
          `Tarefa "${taskToDelete.title}" excluída com sucesso!`
        );
        this.tasks.update((tasks) =>
          tasks.filter((t) => t.id !== taskToDelete.id)
        );
        this.closeModal();
      },
      error: () => this.toastService.error(`Falha ao excluir a tarefa.`),
    });
  }

  // Fecha o modal e reseta a tarefa selecionada
  closeModal() {
    this.isDeleteModalVisible.set(false);
    this.selectedTask.set(null);
  }

  // Navega para a página de edição de tarefa
  editTask(id: number) {
    this.router.navigate(["/tasks/edit", id]);
  }
}
