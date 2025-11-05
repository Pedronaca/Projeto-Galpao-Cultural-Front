import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-admin',
    standalone: true,
    imports: [RouterLink, CommonModule, FormsModule],
    templateUrl: './admin.html',
    styleUrl: './admin.css'
})
export class Admin implements OnInit {
    emprestimos: any[] = [];
    emprestimosFiltrados: any[] = [];
    filtroTelefone = '';
    filtroNome = '';
    filtroTitulo = '';
    mostrarFiltros = false;

    constructor(private authService: AuthService) { }

    ngOnInit() {
        this.carregarEmprestimos();
    }

    carregarEmprestimos() {
        const emprestimos = JSON.parse(localStorage.getItem('emprestimos') || '[]');
        // Ordena por data mais recente primeiro
        this.emprestimos = emprestimos.sort((a: any, b: any) => {
            return new Date(b.dataEmprestimo || 0).getTime() - new Date(a.dataEmprestimo || 0).getTime();
        });
        this.emprestimosFiltrados = this.emprestimos;
        this.aplicarFiltros();
    }

    aplicarFiltros() {
        this.emprestimosFiltrados = this.emprestimos.filter((emp: any) => {
            const matchTelefone = !this.filtroTelefone ||
                emp.telefone?.toLowerCase().includes(this.filtroTelefone.toLowerCase());
            const matchNome = !this.filtroNome ||
                emp.nome?.toLowerCase().includes(this.filtroNome.toLowerCase());
            const matchTitulo = !this.filtroTitulo ||
                emp.titulo?.toLowerCase().includes(this.filtroTitulo.toLowerCase());

            return matchTelefone && matchNome && matchTitulo;
        });
    }

    limparFiltros() {
        this.filtroTelefone = '';
        this.filtroNome = '';
        this.filtroTitulo = '';
        this.aplicarFiltros();
    }

    devolverLivro(livro: any) {
        if (confirm(`Tem certeza que deseja marcar "${livro.titulo}" como devolvido?`)) {
            const emprestimos = JSON.parse(localStorage.getItem('emprestimos') || '[]');
            const emprestimosAtualizados = emprestimos.filter((emp: any) => emp.id !== livro.id);
            localStorage.setItem('emprestimos', JSON.stringify(emprestimosAtualizados));

            this.carregarEmprestimos();
            alert('Livro marcado como devolvido!');
        }
    }

    deletarEmprestimo(livro: any) {
        if (confirm(`Tem certeza que deseja EXCLUIR o empréstimo de "${livro.titulo}"? Esta ação não pode ser desfeita.`)) {
            const emprestimos = JSON.parse(localStorage.getItem('emprestimos') || '[]');
            const emprestimosAtualizados = emprestimos.filter((emp: any) => emp.id !== livro.id);
            localStorage.setItem('emprestimos', JSON.stringify(emprestimosAtualizados));

            this.carregarEmprestimos();
            alert('Empréstimo excluído!');
        }
    }

    exportarDados() {
        const dados = JSON.stringify(this.emprestimos, null, 2);
        const blob = new Blob([dados], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `emprestimos_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        window.URL.revokeObjectURL(url);
    }

    logout() {
        if (confirm('Deseja realmente sair do painel administrativo?')) {
            this.authService.logout();
        }
    }
}

