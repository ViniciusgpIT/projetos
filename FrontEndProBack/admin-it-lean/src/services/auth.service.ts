import { Injectable, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { Observable, tap, map, catchError, of, switchMap } from "rxjs";
import { LoginResponse, ApiResponse, User } from "../models/user.model";

@Injectable({ providedIn: "root" })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  // URL base da API (deve estar em uma variável de ambiente em um projeto real)
  private readonly apiUrl = "http://localhost:3000";
  private readonly TOKEN_KEY = "jwt_token";

  // Signal para armazenar os dados do usuário logado
  currentUser = signal<User | null>(null);

  // Realiza o login do usuário, busca o perfil e retorna o usuário
  login(credentials: {
    email: string;
    password: string;
  }): Observable<User | null> {
    return this.http
      .post<ApiResponse<LoginResponse>>(
        `${this.apiUrl}/auth/login`,
        credentials
      )
      .pipe(
        map((response) => response.data), // Extrai os dados da resposta envelopada
        switchMap((response) => {
          // Encadeia a próxima requisição
          if (response?.access_token) {
            this.setToken(response.access_token);
            return this.loadUserProfile(); // Retorna o observable do perfil
          }
          // Se não houver token, lança um erro que será pego pelo catchError
          throw new Error("Token de acesso não encontrado na resposta da API.");
        }),
        catchError((err) => {
          // Garante que o estado esteja limpo em caso de erro no login
          this.logout();
          throw err; // Re-lança o erro para ser tratado no componente
        })
      );
  }

  // Registra um novo usuário
  register(user: Partial<User>): Observable<User> {
    return this.http
      .post<ApiResponse<User>>(`${this.apiUrl}/auth/register`, user)
      .pipe(map((response) => response.data));
  }

  // Extrai o ID do usuário do token JWT
  private getUserIdFromToken(): number | null {
    const token = this.getToken();
    if (!token) return null;
    const decoded = this.decodeToken(token);
    // A claim 'sub' (subject) no JWT geralmente contém o ID do usuário
    return decoded?.sub ?? null;
  }

  // Busca o perfil do usuário logado e atualiza o signal
  loadUserProfile(): Observable<User | null> {
    const userId = this.getUserIdFromToken();
    if (!userId) {
      this.logout(); // Se não houver ID do usuário, desloga
      return of(null);
    }
    // Chama o endpoint do dashboard, que sabemos que retorna o avatarUrl
    return this.http
      .get<ApiResponse<User>>(`${this.apiUrl}/user/${userId}/dashboard`)
      .pipe(
        map((response) => response.data),
        tap((user) => this.currentUser.set(user)), // Atualiza o signal com os dados completos
        catchError(() => {
          this.logout(); // Se o perfil não puder ser carregado, desloga
          return of(null);
        })
      );
  }

  // Realiza o logout do usuário
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.currentUser.set(null); // Limpa o usuário do signal
    this.router.navigate(["/login"]);
  }

  // Salva o token no localStorage
  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  // Obtém o token do localStorage
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  // Decodifica o payload de um token JWT
  private decodeToken(token: string): any | null {
    try {
      const payload = token.split(".")[1];
      const decodedPayload = atob(payload);
      return JSON.parse(decodedPayload);
    } catch (error) {
      console.error("Falha ao decodificar o token", error);
      return null;
    }
  }

  // Verifica se o usuário está autenticado pela presença e validade de um token
  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token || token === "undefined") {
      return false;
    }

    const decodedToken = this.decodeToken(token);
    if (!decodedToken || !decodedToken.exp) {
      return false; // Token inválido ou sem data de expiração
    }

    const expirationDate = decodedToken.exp * 1000;
    const now = Date.now();

    return expirationDate > now;
  }
}
