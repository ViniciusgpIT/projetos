import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
  signal,
  computed,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-layout",
  templateUrl: "./layout.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
})
export class LayoutComponent implements OnInit {
  // Injeção de dependências
  private authService = inject(AuthService);

  // Signal para controlar a visibilidade do menu em telas menores
  isMenuOpen = signal(false);

  // URL raiz da API para construir o caminho da imagem do avatar
  readonly apiRootUrl = "http://localhost:3000";

  // Consome o signal do usuário logado do serviço de autenticação
  currentUser = this.authService.currentUser;

  // Computa as iniciais do nome do usuário, com fallback para o email
  userInitials = computed(() => {
    const user = this.currentUser();
    if (!user) {
      return "??";
    }
    // Usa o nome se estiver disponível e não for vazio, caso contrário, usa o email.
    const displayName = user.name?.trim() ? user.name : user.email;
    if (!displayName) {
      return "??"; // Fallback caso nenhum dos dois exista
    }

    const nameParts = displayName.split(" ");
    // Se for um email, pega as duas primeiras letras. Se for nome composto, pega as iniciais.
    if (displayName.includes("@") || nameParts.length < 2) {
      return displayName.substring(0, 2).toUpperCase();
    }

    const initials = `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`;
    return initials.toUpperCase();
  });

  // Lista de itens de navegação do menu
  navItems = [
    { name: "Usuários", path: "/users" },
    { name: "Upload Avatar", path: "/upload" },
    { name: "Tarefas", path: "/tasks" }, // Novo item de menu
  ];

  ngOnInit(): void {
    // Garante que o perfil do usuário seja carregado ao iniciar o layout,
    // caso o usuário recarregue a página.
    if (!this.currentUser()) {
      this.authService.loadUserProfile().subscribe();
    }
  }

  // Função para fazer logout
  logout() {
    this.authService.logout();
  }

  // Alterna a visibilidade do menu
  toggleMenu() {
    this.isMenuOpen.update((v) => !v);
  }
}
