import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
} from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { finalize } from "rxjs";
import { UserService } from "../../services/user.service";
import { ToastService } from "../../services/toast.service";
import { SpinnerComponent } from "../shared/spinner/spinner.component";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-avatar-upload",
  templateUrl: "./avatar-upload.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, SpinnerComponent],
})
export class AvatarUploadComponent {
  // Injeção de dependências
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private toastService = inject(ToastService);
  private authService = inject(AuthService);

  // Signal para controlar o estado de envio
  isSubmitting = signal(false);

  // Criação do formulário com validações
  uploadForm = this.fb.group({
    userId: ["", [Validators.required, Validators.pattern("^[0-9]*$")]],
    file: [null as File | null, Validators.required],
  });

  // Lida com a mudança no input de arquivo
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.uploadForm.patchValue({ file });
      this.uploadForm.get("file")?.updateValueAndValidity();
    }
  }

  // Lida com o envio do formulário
  onSubmit(): void {
    if (this.uploadForm.invalid) {
      this.toastService.warning(
        "Por favor, preencha o ID do usuário e selecione um arquivo."
      );
      return;
    }

    this.isSubmitting.set(true);
    const { userId, file } = this.uploadForm.value;

    this.userService
      .uploadAvatar(Number(userId), file!)
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: (response) => {
          this.toastService.success("Avatar enviado com sucesso!");
          this.uploadForm.reset();
          // Se o avatar do usuário logado foi atualizado, recarrega o perfil
          if (this.authService.currentUser()?.id === Number(userId)) {
            this.authService.loadUserProfile().subscribe();
          }
        },
        error: (err) => {
          const message = err.error?.message || "Falha ao enviar o avatar.";
          this.toastService.error(message);
        },
      });
  }
}
