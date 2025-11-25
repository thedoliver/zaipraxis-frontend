import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {

  camposForm: FormGroup;
  loading = false;
  returnUrl = '/home';

  constructor(
    private fb: FormBuilder,
    private toast: ToastrService,
    private service: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ){
    this.camposForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit(): void {
    const routeReturn = this.route.snapshot.queryParamMap.get('returnUrl');
    if (routeReturn) {
      this.returnUrl = routeReturn;
    }
  }
  
  async logar() {
    this.camposForm.markAllAsTouched();
    if (this.camposForm.invalid) {
      return;
    }
    this.loading = true;
    const { email, senha } = this.camposForm.value;
    try {
      await this.service.signIn(email, senha);
      this.toast.success('Login realizado com sucesso!');
      this.router.navigateByUrl(this.returnUrl);
    } catch (err: any) {
      const code = err?.code || 'auth/unknown';
      const message = this.translateError(code);
      this.toast.error(message, 'Erro no login');
    } finally {
      this.loading = false;
    }
  }

  onSubmit(): void {
    this.logar();
  }

  async signInWithGoogle() {
    this.loading = true;
    try {
      await this.service.signInWithGoogle();
      this.toast.success('Login realizado com Google!');
      this.router.navigateByUrl(this.returnUrl);
    } catch (err: any) {
      const code = err?.code || 'auth/unknown';
      const message = this.translateError(code);
      this.toast.error(message, 'Erro no login');
    } finally {
      this.loading = false;
    }
  }

  goToSignUp() {
    this.router.navigate(['/signup']);
  }

  goToForgotPassword() {
    this.router.navigate(['/forgot-password']);
  }

  private translateError(code: string): string {
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/invalid-login-credentials':
      case 'auth/wrong-password':
        return 'Credenciais inválidas. Verifique e tente novamente.';
      case 'auth/user-not-found':
        return 'Usuário não encontrado.';
      case 'auth/popup-closed-by-user':
        return 'Login cancelado.';
      default:
        return 'Não foi possível completar o login.';
    }
  }
}
