

import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideZonelessChangeDetection } from '@angular/core';

import { AppComponent } from './src/app.component';
import { appRoutes } from './src/app.routes';
import { authInterceptor } from './src/interceptors/auth.interceptor';

// Inicializa a aplicação Angular
bootstrapApplication(AppComponent, {
  providers: [
    // Habilita o modo zoneless para detecção de mudanças baseada em signals
    provideZonelessChangeDetection(),
    // Configura o roteador da aplicação, usando a estratégia de hash para compatibilidade
    provideRouter(appRoutes, withHashLocation()),
    // Configura o HttpClient do Angular para fazer requisições HTTP
    // e registra o interceptor de autenticação
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
}).catch((err) => console.error(err));

// AI Studio always uses an `index.tsx` file for all project types.
