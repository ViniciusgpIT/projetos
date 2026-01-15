import { Routes } from "@angular/router";
import { authGuard } from "./guards/auth.guard";
import { LoginComponent } from "./components/login/login.component";
import { LayoutComponent } from "./components/layout/layout.component";
import { UserListComponent } from "./components/user-list/user-list.component";
import { UserFormComponent } from "./components/user-form/user-form.component";
import { AvatarUploadComponent } from "./components/avatar-upload/avatar-upload.component";
import { TaskListComponent } from "./components/task-list/task-list.component";
import { TaskFormComponent } from "./components/task-form/task-form.component";

// Definição das rotas da aplicação
export const appRoutes: Routes = [
  { path: "login", component: LoginComponent },
  {
    path: "",
    component: LayoutComponent,
    canActivate: [authGuard], // Protege o layout e suas rotas filhas
    children: [
      { path: "", redirectTo: "users", pathMatch: "full" },
      { path: "users", component: UserListComponent },
      { path: "users/new", component: UserFormComponent },
      { path: "users/edit/:id", component: UserFormComponent },
      { path: "upload", component: AvatarUploadComponent },
      { path: "tasks", component: TaskListComponent }, // Rota para listar tarefas
      { path: "tasks/new", component: TaskFormComponent }, // Rota para criar tarefa
      { path: "tasks/edit/:id", component: TaskFormComponent }, // Rota para editar tarefa
    ],
  },
  // Redireciona qualquer rota não encontrada para o login
  { path: "**", redirectTo: "login" },
];
