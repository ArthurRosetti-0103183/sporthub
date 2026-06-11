import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('sporthub_token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  // Perfil
  getPerfil(): Observable<any> {
    return this.http.get(`${this.apiUrl}/usuarios/perfil`, { headers: this.getHeaders() });
  }

  updatePerfil(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/usuarios/perfil`, data, { headers: this.getHeaders() });
  }

  // Modalidades
  getModalidades(): Observable<any> {
    return this.http.get(`${this.apiUrl}/modalidades`, { headers: this.getHeaders() });
  }

  // Treinos
  getTreinos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/treinos`, { headers: this.getHeaders() });
  }

  addTreino(treino: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/treinos`, treino, { headers: this.getHeaders() });
  }

  getEstatisticas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/treinos/estatisticas`, { headers: this.getHeaders() });
  }

  getEvolucao(): Observable<any> {
    return this.http.get(`${this.apiUrl}/treinos/evolucao`, { headers: this.getHeaders() });
  }
}
