import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent {
  form: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private toast: ToastrService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  async onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { email } = this.form.value;
    this.loading = true;
    try {
      await this.authService.forgotPassword(email);
      this.toast.success('Enviamos um e-mail para redefinir sua senha.');
      this.router.navigate(['/login']);
    } catch (err: any) {
      const code = err?.code || 'auth/unknown';
      const message = this.translateError(code);
      this.toast.error(message, 'Erro ao enviar e-mail');
    } finally {
      this.loading = false;
    }
  }

  voltarLogin() {
    this.router.navigate(['/login']);
  }

  private translateError(code: string): string {
    switch (code) {
      case 'auth/user-not-found':
        return 'Usuário não encontrado.';
      default:
        return 'Não foi possível enviar o e-mail de redefinição.';
    }
  }
}
