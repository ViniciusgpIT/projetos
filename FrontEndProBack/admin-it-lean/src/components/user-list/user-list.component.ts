import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
  signal,
  computed,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { finalize } from "rxjs";
import { User, DashboardData } from "../../models/user.model";
import { UserService } from "../../services/user.service";
import { ToastService } from "../../services/toast.service";
import { SpinnerComponent } from "../shared/spinner/spinner.component";
import { ModalComponent } from "../shared/modal/modal.component";

@Component({
  selector: "app-user-list",
  templateUrl: "./user-list.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, SpinnerComponent, ModalComponent],
})
export class UserListComponent implements OnInit {
  // Injeção de dependências
  private userService = inject(UserService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  // Signals para gerenciar o estado do componente
  users = signal<User[]>([]);
  isLoading = signal(true);
  searchTerm = signal("");

  // Estado do modal
  isDeleteModalVisible = signal(false);
  isDashboardModalVisible = signal(false);
  selectedUser = signal<User | null>(null);
  dashboardData = signal<DashboardData | null>(null);
  isDashboardLoading = signal(false);

  // Paginação
  currentPage = signal(1);
  itemsPerPage = 10;

  // Computa a lista de usuários filtrada com base no termo de busca
  filteredUsers = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.users();
    return this.users().filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term)
    );
  });

  // Computa a lista de usuários para a página atual
  paginatedUsers = computed(() => {
    const users = this.filteredUsers();
    const startIndex = (this.currentPage() - 1) * this.itemsPerPage;
    return users.slice(startIndex, startIndex + this.itemsPerPage);
  });

  // Computa o número total de páginas
  totalPages = computed(() => {
    return Math.ceil(this.filteredUsers().length / this.itemsPerPage);
  });

  ngOnInit() {
    this.loadUsers();
  }

  // Carrega os usuários da API
  loadUsers() {
    this.isLoading.set(true);
    this.userService
      .getUsers()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (data) => this.users.set(data),
        error: () => this.toastService.error("Falha ao carregar usuários."),
      });
  }

  // Abre o modal de confirmação para exclusão
  openDeleteModal(user: User) {
    this.selectedUser.set(user);
    this.isDeleteModalVisible.set(true);
  }

  // Confirma e executa a exclusão do usuário
  confirmDelete() {
    const userToDelete = this.selectedUser();
    if (!userToDelete) return;

    this.userService.deleteUser(userToDelete.id).subscribe({
      next: () => {
        this.toastService.success(
          `Usuário ${userToDelete.name} excluído com sucesso!`
        );
        this.users.update((users) =>
          users.filter((u) => u.id !== userToDelete.id)
        );
        this.closeModals();
      },
      error: () => this.toastService.error(`Falha ao excluir o usuário.`),
    });
  }

  // Abre o modal do dashboard e carrega os dados
  showDashboard(user: User) {
    this.selectedUser.set(user);
    this.isDashboardModalVisible.set(true);
    this.isDashboardLoading.set(true);
    this.dashboardData.set(null);

    this.userService
      .getDashboard(user.id)
      .pipe(finalize(() => this.isDashboardLoading.set(false)))
      .subscribe({
        next: (data) => this.dashboardData.set(data),
        error: () =>
          this.toastService.error("Falha ao carregar dados do dashboard."),
      });
  }

  // Fecha todos os modais e reseta o usuário selecionado
  closeModals() {
    this.isDeleteModalVisible.set(false);
    this.isDashboardModalVisible.set(false);
    this.selectedUser.set(null);
  }

  // Atualiza o termo de busca
  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
    this.currentPage.set(1); // Reseta para a primeira página ao buscar
  }

  // Navega para a página de edição de usuário
  editUser(id: number) {
    this.router.navigate(["/users/edit", id]);
  }

  // Funções de controle da paginação
  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  nextPage() {
    this.goToPage(this.currentPage() + 1);
  }

  previousPage() {
    this.goToPage(this.currentPage() - 1);
  }
}
