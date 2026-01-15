import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, map } from "rxjs";
import { User, DashboardData, ApiResponse } from "../models/user.model";

@Injectable({ providedIn: "root" })
export class UserService {
  private http = inject(HttpClient);
  // URL raiz da API para flexibilidade
  private readonly apiRootUrl = "http://localhost:3000";
  // URL base para endpoints de usuário
  private readonly userApiUrl = `${this.apiRootUrl}/user`;

  // Busca todos os usuários
  getUsers(): Observable<User[]> {
    return this.http.get<ApiResponse<User[]>>(this.userApiUrl).pipe(
      map((response) => response.data) // Extrai o array de usuários
    );
  }

  // Busca um usuário pelo ID
  getUserById(id: number): Observable<User> {
    return this.http.get<ApiResponse<User>>(`${this.userApiUrl}/${id}`).pipe(
      map((response) => response.data) // Extrai o objeto do usuário
    );
  }

  // Atualiza um usuário existente
  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http
      .put<ApiResponse<User>>(`${this.userApiUrl}/${id}`, user)
      .pipe(
        map((response) => response.data) // Extrai o usuário atualizado
      );
  }

  // Deleta um usuário pelo ID
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.userApiUrl}/${id}`);
  }

  // Busca os dados do dashboard de um usuário
  getDashboard(id: number): Observable<DashboardData> {
    return this.http
      .get<ApiResponse<DashboardData>>(`${this.userApiUrl}/${id}/dashboard`)
      .pipe(
        map((response) => response.data) // Extrai os dados do dashboard
      );
  }

  // Envia o avatar do usuário para a API
  uploadAvatar(id: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append("file", file, file.name);

    // O HttpClient define o Content-Type como multipart/form-data automaticamente
    // quando o corpo da requisição é um objeto FormData.
    return this.http.post<any>(
      `${this.apiRootUrl}/upload/${id}/avatar`,
      formData
    );
  }
}
