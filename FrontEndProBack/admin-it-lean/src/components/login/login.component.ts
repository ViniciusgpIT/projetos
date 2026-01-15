import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
} from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { CommonModule } from "@angular/common";
import { finalize } from "rxjs";
import { AuthService } from "../../services/auth.service";
import { ToastService } from "../../services/toast.service";
import { SpinnerComponent } from "../shared/spinner/spinner.component";
import { User } from "../../models/user.model";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, SpinnerComponent],
})
export class LoginComponent {
  // Injeção de dependências
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  // Signal para controlar o estado de carregamento
  isLoading = signal(false);

  // Criação do formulário de login com validações
  loginForm = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", Validators.required],
  });

  // Função para lidar com o envio do formulário
  onSubmit() {
    if (this.loginForm.invalid) {
      this.toastService.warning(
        "Por favor, preencha todos os campos corretamente."
      );
      return;
    }

    this.isLoading.set(true);
    const { email, password } = this.loginForm.value;

    this.authService
      .login({ email: email!, password: password! })
      .pipe(
        finalize(() => this.isLoading.set(false)) // Garante que o loading seja desativado
      )
      .subscribe({
        next: (user: User | null) => {
          // A navegação agora ocorre apenas se um usuário válido for retornado
          if (user) {
            this.toastService.success("Login realizado com sucesso!");
            this.router.navigate(["/"]);
          } else {
            // Caso o `loadUserProfile` falhe e retorne null, ou por outro motivo
            this.toastService.error(
              "Não foi possível carregar os dados do usuário."
            );
          }
        },
        error: (err) => {
          // Trata tanto erros de HTTP (com err.error.message) quanto erros lançados no pipe (com err.message)
          const errorMessage =
            err.error?.message ||
            err.message ||
            "Credenciais inválidas. Tente novamente.";
          this.toastService.error(errorMessage);
        },
      });
  }
}
