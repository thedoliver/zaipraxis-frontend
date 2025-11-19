import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavComponent } from './components/nav/nav.component';
import { HomeComponent } from './components/home/home.component';
import { ConsultorListComponent } from './components/consultor/consultor-list/consultor-list.component';

const routes: Routes = [
  {
    path: '',
    component: NavComponent, children: [
      { path: 'home', component: HomeComponent },
      { path: 'consultores', component: ConsultorListComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
