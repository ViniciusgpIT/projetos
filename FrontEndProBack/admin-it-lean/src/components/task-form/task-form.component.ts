import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
  signal,
} from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";
import { finalize } from "rxjs";
import { TaskService } from "../../services/task.service";
import { ToastService } from "../../services/toast.service";
import { Task } from "../../models/user.model";
import { SpinnerComponent } from "../shared/spinner/spinner.component";

@Component({
  selector: "app-task-form",
  templateUrl: "./task-form.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SpinnerComponent],
})
export class TaskFormComponent implements OnInit {
  // Injeção de dependências
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);
  private toastService = inject(ToastService);

  // Signals para gerenciar o estado do componente
  isLoading = signal(false);
  isSubmitting = signal(false);
  isEditMode = signal(false);
  taskId = signal<number | null>(null);

  // Criação do formulário com validações
  taskForm = this.fb.group({
    title: ["", Validators.required],
    completed: [false],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get("id");

    if (id) {
      // MODO DE EDIÇÃO: busca os dados da tarefa
      this.isEditMode.set(true);
      this.taskId.set(+id);
      this.isLoading.set(true);

      this.taskService
        .getTaskById(+id)
        .pipe(finalize(() => this.isLoading.set(false)))
        .subscribe({
          next: (task) => {
            if (task) {
              this.taskForm.patchValue(task);
            }
          },
          error: () => {
            this.toastService.error("Tarefa não encontrada.");
            this.router.navigate(["/tasks"]);
          },
        });
    } else {
      // MODO DE CRIAÇÃO
      this.isEditMode.set(false);
    }
  }

  // Função para lidar com o envio do formulário
  onSubmit() {
    if (this.taskForm.invalid) {
      this.toastService.warning("Por favor, preencha todos os campos.");
      return;
    }

    this.isSubmitting.set(true);
    const formData = this.taskForm.getRawValue() as Partial<Task>;

    const action$ = this.isEditMode()
      ? this.taskService.updateTask(this.taskId()!, formData)
      : this.taskService.createTask(formData);

    action$.pipe(finalize(() => this.isSubmitting.set(false))).subscribe({
      next: () => {
        this.toastService.success(
          `Tarefa ${this.isEditMode() ? "atualizada" : "criada"} com sucesso!`
        );
        this.router.navigate(["/tasks"]);
      },
      error: (err) => {
        const message =
          err.error?.message ||
          `Erro ao ${this.isEditMode() ? "atualizar" : "criar"} tarefa.`;
        this.toastService.error(message);
      },
    });
  }
}
