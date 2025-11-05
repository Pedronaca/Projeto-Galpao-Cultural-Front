import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Emprestimo {
    id?: number;
    nome: string;
    telefone: string;
    titulo: string;
    autor: string;
    dataEmprestimo?: string;
}

@Injectable({
    providedIn: 'root'
})
export class EmprestimoService {
    private apiUrl = `${environment.apiUrl}/emprestimos`;

    constructor(private http: HttpClient) { }

    // Criar novo empréstimo
    criarEmprestimo(emprestimo: Emprestimo): Observable<Emprestimo> {
        return this.http.post<Emprestimo>(this.apiUrl, emprestimo);
    }

    // Buscar empréstimos por telefone
    buscarPorTelefone(telefone: string): Observable<Emprestimo[]> {
        return this.http.get<Emprestimo[]>(`${this.apiUrl}/buscar?telefone=${encodeURIComponent(telefone)}`);
    }

    // Devolver livro (deletar empréstimo)
    devolverLivro(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    // Listar todos os empréstimos (opcional, se precisar)
    listarTodos(): Observable<Emprestimo[]> {
        return this.http.get<Emprestimo[]>(this.apiUrl);
    }
}



