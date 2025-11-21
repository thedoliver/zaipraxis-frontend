import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavComponent } from './components/nav/nav.component';
import { HomeComponent } from './components/home/home.component';
import { ConsultorListComponent } from './components/consultor/consultor-list/consultor-list.component';
import { ConsultorCreateComponent } from './components/consultor/consultor-create/consultor-create.component';
import { LoginComponent } from './components/login/login.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: NavComponent, children: [
      { path: 'home', component: HomeComponent },
      { path: 'consultores', component: ConsultorListComponent},
      { path: 'consultores/create', component: ConsultorCreateComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
