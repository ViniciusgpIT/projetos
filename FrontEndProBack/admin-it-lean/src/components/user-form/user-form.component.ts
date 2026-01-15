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
import { UserService } from "../../services/user.service";
import { AuthService } from "../../services/auth.service";
import { ToastService } from "../../services/toast.service";
import { User } from "../../models/user.model";
import { SpinnerComponent } from "../shared/spinner/spinner.component";

@Component({
  selector: "app-user-form",
  templateUrl: "./user-form.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SpinnerComponent],
})
export class UserFormComponent implements OnInit {
  // Injeção de dependências
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private authService = inject(AuthService); // Injeta o AuthService
  private toastService = inject(ToastService);

  // Signals para gerenciar o estado do componente
  isLoading = signal(false);
  isSubmitting = signal(false);
  isEditMode = signal(false);
  userId = signal<number | null>(null);

  // Criação do formulário com validações
  userForm = this.fb.group({
    name: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    password: [""], // Validador será adicionado condicionalmente
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get("id");

    if (id) {
      // MODO DE EDIÇÃO: busca os dados do usuário
      this.isEditMode.set(true);
      this.userId.set(+id);
      this.isLoading.set(true); // Ativa o loading APENAS para edição

      this.userService
        .getUserById(+id)
        .pipe(finalize(() => this.isLoading.set(false)))
        .subscribe({
          next: (user) => {
            if (user) {
              this.userForm.patchValue(user);
            }
          },
          error: () => {
            this.toastService.error("Usuário não encontrado.");
            this.router.navigate(["/users"]);
          },
        });
    } else {
      // MODO DE CRIAÇÃO: Adiciona validadores para a senha
      this.isEditMode.set(false);
      this.userForm
        .get("password")
        ?.setValidators([Validators.required, Validators.minLength(6)]);
      this.userForm.get("password")?.updateValueAndValidity();
    }
  }

  // Função para lidar com o envio do formulário
  onSubmit() {
    if (this.userForm.invalid) {
      this.toastService.warning("Por favor, preencha os campos obrigatórios.");
      return;
    }

    this.isSubmitting.set(true);
    const formData = this.userForm.getRawValue() as Partial<
      User & { password?: string }
    >;

    // No modo de edição, se a senha estiver em branco, não a envie
    if (this.isEditMode() && !formData.password) {
      delete formData.password;
    }

    // Escolhe a ação (criar ou atualizar) com base no modo
    const action$ = this.isEditMode()
      ? this.userService.updateUser(this.userId()!, formData)
      : this.authService.register(formData); // Usa authService.register para criar

    action$.pipe(finalize(() => this.isSubmitting.set(false))).subscribe({
      next: () => {
        this.toastService.success(
          `Usuário ${this.isEditMode() ? "atualizado" : "criado"} com sucesso!`
        );
        this.router.navigate(["/users"]);
      },
      error: (err) => {
        const message =
          err.error?.message ||
          `Erro ao ${this.isEditMode() ? "atualizar" : "criar"} usuário.`;
        this.toastService.error(message);
      },
    });
  }
}
