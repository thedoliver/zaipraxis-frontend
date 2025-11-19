import {AfterViewInit, Component, ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { Consultor } from '../../../models/consultor';

@Component({
  selector: 'app-consultor-list',
  standalone: false,
  templateUrl: './consultor-list.component.html',
  styleUrl: './consultor-list.component.scss'
})
export class ConsultorListComponent implements AfterViewInit {

  ELEMENT_DATA: Consultor[] = [
    {id:1, nome:' Denis Machado', email: 'denis@email.com', telefone: '1234-4321', areaEspecializacao:'Software Engineer', dataCadastro:'19/10/2015' }
  ];

  displayedColumns: string[] = ['id', 'nome', 'email', 'telefone' ,'areaEspecializacao', 'dataCadastro', 'acoes'];
  dataSource = new MatTableDataSource<Consultor>(this.ELEMENT_DATA);

  @ViewChild(MatPaginator) paginator: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

}
