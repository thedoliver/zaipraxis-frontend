import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ConsultorService } from '../../../services/consultor.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-consultor-delete',
  standalone: false,
  templateUrl: './consultor-delete.component.html',
  styleUrl: './consultor-delete.component.scss'
})
export class ConsultorDeleteComponent implements OnInit{

  camposForm!: FormGroup;
  id!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private consultorService: ConsultorService,
    private toast: ToastrService
  ){}

  ngOnInit(): void {

    this.id = this.route.snapshot.paramMap.get('id');

    this.camposForm = this.fb.group({
      nome: [''],
      email:[''],
      telefone:[''],
      areaEspecializacao: ['']
    });

    this.consultorService.findById(this.id).subscribe({
      next: (consultor: any) => {
        this.camposForm.patchValue({
          nome: consultor.nome ?? '',
          email: consultor.email ?? '',
          telefone: consultor.telefone ?? '',
          areaEspecializacao: consultor.areaEspecializacao
        });
        this.camposForm.disable({emitEvent: false });
      },
      error: (err) => {
        console.error('[ConsultorDeleteComponent] erro ao carregar consultor', err);
        this.toast.error('Não foi possível carregar o consultor.');
        this.router.navigate(['../'], { relativeTo: this.route });
      }
    });    
  }

  confirmarDelete(){
    this.consultorService.delete(this.id).subscribe({
      next: () => {
        this.toast.success('Consultor deletado com sucesso.');
        this.router.navigate(['/consultores']);
      },
      error: (err) => {
        console.error('[ConsultorDeleteComponent] erro ao deletar', err);
        this.toast.error('Falha ao deletar o consultor.');
      }
    });
  }


}
