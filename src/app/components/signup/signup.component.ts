import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
  form: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toast: ToastrService
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmaSenha: ['', [Validators.required]]
    });
  }

  async onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || !this.senhasConferem()) {
      if (!this.senhasConferem()) {
        this.toast.error('As senhas precisam ser iguais.');
      }
      return;
    }
    const { email, senha } = this.form.value;
    this.loading = true;
    try {
      await this.authService.signUp(email, senha);
      this.toast.success('Conta criada com sucesso! Faça o login.');
      this.router.navigate(['/login']);
    } catch (err: any) {
      const code = err?.code || 'auth/unknown';
      const message = this.translateError(code);
      this.toast.error(message, 'Erro ao cadastrar');
    } finally {
      this.loading = false;
    }
  }

  senhasConferem(): boolean {
    const { senha, confirmaSenha } = this.form.value;
    return senha === confirmaSenha;
  }

  voltarLogin() {
    this.router.navigate(['/login']);
  }

  private translateError(code: string): string {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'E-mail já cadastrado.';
      case 'auth/weak-password':
        return 'Senha muito fraca. Use ao menos 6 caracteres.';
      default:
        return 'Não foi possível criar a conta.';
    }
  }
}
