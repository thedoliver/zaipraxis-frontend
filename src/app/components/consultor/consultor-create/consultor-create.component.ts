import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConsultorService } from '../../../services/consultor.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Consultor } from '../../../models/consultor';

@Component({
  selector: 'app-consultor-create',
  standalone: false,
  templateUrl: './consultor-create.component.html',
  styleUrl: './consultor-create.component.scss'
})
export class ConsultorCreateComponent implements OnInit {

  camposForm: FormGroup;

  constructor( private fb: FormBuilder,
    private toastr: ToastrService,
    private consultorService: ConsultorService,
    private router: Router
  ){
    this.camposForm = this.fb.group({
      id:[''],
      nome:['', [Validators.required]],
      email:['', [Validators.required]],
      telefone:['', [Validators.required]],
      areaEspecializacao:['', [Validators.required]]
    });
  }

  ngOnInit(): void {}

  cadastrar (){

    this.camposForm.markAllAsTouched();
    
    if (this.camposForm.invalid){
      this.toastr.warning('Preencha os campos corretamente.');
      return;
    }

    const formConsultor = this.camposForm.value as Consultor;

    this.consultorService.create(formConsultor)
      .then((response) => {
        this.toastr.success('Cadastrado com sucesso');
        this.voltar();
      })
      .catch((err) => {
        const payload = err?.error;

        if (payload?.message) {
          this.toastr.error(payload.message);
          return;
        }
        this.toastr.error('error ao cadastrar consultor');
      });
  }

  voltar() {
    this.router.navigate(['/consultores']); // ou this.router.navigate(['../'], { relativeTo: this.route });
  }

}
