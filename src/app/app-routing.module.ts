import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavComponent } from './components/nav/nav.component';
import { HomeComponent } from './components/home/home.component';
import { ConsultorListComponent } from './components/consultor/consultor-list/consultor-list.component';
import { ConsultorCreateComponent } from './components/consultor/consultor-create/consultor-create.component';
import { LoginComponent } from './components/login/login.component';
import { ConsultorUpdateComponent } from './components/consultor/consultor-update/consultor-update.component';
import { ConsultorDeleteComponent } from './components/consultor/consultor-delete/consultor-delete.component';
import { SignupComponent } from './components/signup/signup.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  {
    path: '',
    component: NavComponent,
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'consultores', component: ConsultorListComponent},
      { path: 'consultores/create', component: ConsultorCreateComponent },
      { path: 'consultores/update/:id', component: ConsultorUpdateComponent},
      { path: 'consultores/delete/:id', component: ConsultorDeleteComponent}
    ]
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
