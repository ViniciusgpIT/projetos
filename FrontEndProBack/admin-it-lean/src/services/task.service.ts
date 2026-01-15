import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, map } from "rxjs";
import { ApiResponse, Task } from "../models/user.model";

@Injectable({ providedIn: "root" })
export class TaskService {
  private http = inject(HttpClient);
  // URL base para endpoints de tarefas
  private readonly taskApiUrl = "http://localhost:3000/task";

  // Busca todas as tarefas
  getTasks(): Observable<Task[]> {
    return this.http
      .get<ApiResponse<Task[]>>(this.taskApiUrl)
      .pipe(map((response) => response.data));
  }

  // Busca uma tarefa pelo ID
  getTaskById(id: number): Observable<Task> {
    return this.http
      .get<ApiResponse<Task>>(`${this.taskApiUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  // Cria uma nova tarefa
  createTask(task: Partial<Task>): Observable<Task> {
    return this.http
      .post<ApiResponse<Task>>(this.taskApiUrl, task)
      .pipe(map((response) => response.data));
  }

  // Atualiza uma tarefa existente
  updateTask(id: number, task: Partial<Task>): Observable<Task> {
    return this.http
      .patch<ApiResponse<Task>>(`${this.taskApiUrl}/${id}`, task)
      .pipe(map((response) => response.data));
  }

  // Deleta uma tarefa pelo ID
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.taskApiUrl}/${id}`);
  }
}
