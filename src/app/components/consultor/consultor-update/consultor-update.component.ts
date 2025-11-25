import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { ConsultorService } from '../../../services/consultor.service';
import { Consultor } from '../../../models/consultor';

@Component({
  selector: 'app-consultor-update',
  standalone: false,
  templateUrl: './consultor-update.component.html',
  styleUrl: './consultor-update.component.scss'
})
export class ConsultorUpdateComponent implements OnInit {

  camposForm: FormGroup;
  private idParam: string | null = null;

  constructor(private fb: FormBuilder,
    private toast: ToastrService,
    private consultorService: ConsultorService,
    private router: Router,
    private route: ActivatedRoute,
  ){
    this.camposForm = this.fb.group({
      id:[''],
      nome:['', [Validators.required]],
      email:['', [Validators.required]],
      telefone:['', [Validators.required]],
      areaEspecializacao:['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.idParam = this.route.snapshot.paramMap.get('id');
    if (this.idParam){
      this.loadConsultor(this.idParam);
    }else {
      this.toast.error('ID do cliente nao informado na rota. ');
      this.router.navigate(['/consulores'])
    }
    
  }

  private loadConsultor(id: string): void{
    this.consultorService.findById(id).subscribe({
      next: (consultor: Consultor) => {
        this.camposForm.patchValue({
          id: consultor.id,
          nome: consultor.nome,
          email: consultor.email,
          telefone: consultor.telefone,
          areaEspecializacao: consultor.areaEspecializacao
        });
      },
      error: (err) => {
        const api = err?.error;
        console.warn('faltha ao carregar consultor:', api ?? err);
        this.toast.error('Não foi possivel carregar os dados do cliente.');
        this.router.navigate(['/consultores']);
      }
    })
  }

  atualizar(): void {
    if (!this.idParam) { this.toast.error('ID inválido.'); return; }

    const body: any = { ...this.camposForm.value };
    if (!body.senha) delete body.senha;
    body.id = this.idParam;

    console.log('PUT /clientes payload ->', body);

    this.consultorService.update(body).subscribe({
      next: () => {
        this.toast.success('Consultor atualizado com sucesso!');
        this.router.navigate(['/consultores']);
      },
      error: (err) => {
        const api = err?.error;
        console.error('[ConsultorUpdate] Erro no update: ', api ?? err);
        if (api?.errors.length){
          api.errors.forEach((e: any)=> this.toast.error(`${e.fieldName}: ${e.message}`));
        }else {
          this.toast.error(api?.message ?? 'Falha ao atualizar consultor.')
        }
      }
    });

  }

}
