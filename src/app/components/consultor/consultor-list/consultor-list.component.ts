import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { Consultor } from '../../../models/consultor';
import { ConsultorService } from '../../../services/consultor.service';

@Component({
  selector: 'app-consultor-list',
  standalone: false,
  templateUrl: './consultor-list.component.html',
  styleUrl: './consultor-list.component.scss'
})
export class ConsultorListComponent implements AfterViewInit, OnInit {

  ELEMENT_DATA: Consultor[] = [];

  displayedColumns: string[] = ['id', 'nome', 'email', 'telefone' ,'areaEspecializacao', 'dataCadastro', 'acoes'];
  dataSource = new MatTableDataSource<Consultor>(this.ELEMENT_DATA);

  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private consultorService: ConsultorService){}

  ngOnInit(): void {
    this.getListConsultor();
  }

  getListConsultor(): void {
  this.consultorService.getAllConsultors()
    .subscribe((consultores: Consultor[]) => {
      this.ELEMENT_DATA = consultores;
      this.dataSource = new MatTableDataSource<Consultor>(consultores);
      this.dataSource.paginator = this.paginator;
      console.log('lista de usuários', consultores);
    });
}


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

}
