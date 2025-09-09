import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pessoa } from '../models/pessoa';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PessoaService {
  private readonly base = '/api/pessoas'; // ajuste para seu backend

  constructor(private http: HttpClient) {}

  listar(): Observable<Pessoa[]> {
    return this.http.get<Pessoa[]>(this.base);
  }

  obter(id: number): Observable<Pessoa> {
    return this.http.get<Pessoa>(`${this.base}/${id}`);
  }

  criar(p: Pessoa): Observable<Pessoa> {
    return this.http.post<Pessoa>(this.base, p);
  }

  atualizar(id: number, p: Pessoa): Observable<Pessoa> {
    return this.http.put<Pessoa>(`${this.base}/${id}`, p);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}

export type { Pessoa };
