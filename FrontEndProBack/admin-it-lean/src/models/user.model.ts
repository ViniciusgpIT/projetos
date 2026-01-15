// Interface genérica para a resposta "envelopada" da API
export interface ApiResponse<T> {
  data: T;
}

// Interface para o modelo de usuário
export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  avatarUrl?: string;
}

// Interface para o modelo de Tarefa, alinhada com o schema.prisma
export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

// Interface para a resposta da API de login
export interface LoginResponse {
  access_token: string;
}

// Interface para os dados do dashboard do usuário (estrutura simulada)
export interface DashboardData {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  avatarUrl?: string;
}
