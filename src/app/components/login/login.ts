import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  senha = '';
  erro = '';
  carregando = false;
  mostrarSenha = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  fazerLogin() {
    this.erro = '';
    
    if (!this.email.trim() || !this.senha.trim()) {
      this.erro = 'Por favor, preencha todos os campos';
      return;
    }

    this.carregando = true;

    // Simula um pequeno delay para melhor UX
    setTimeout(() => {
      if (this.authService.login(this.email, this.senha)) {
        this.router.navigate(['/admin']);
      } else {
        this.erro = 'Email ou senha incorretos';
        this.senha = '';
        this.carregando = false;
      }
    }, 500);
  }

  toggleMostrarSenha() {
    this.mostrarSenha = !this.mostrarSenha;
  }
}

