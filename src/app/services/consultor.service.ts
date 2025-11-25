import { Injectable } from '@angular/core';
import { Consultor } from '../models/consultor';
import { Observable } from 'rxjs';
import { Firestore, collection, collectionData, query, orderBy, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../config/api.config';


@Injectable({
  providedIn: 'root'
})
export class ConsultorService {

  nome: string = 'Denis Machado';

  consultor: Consultor = {
    nome: 'Denis machado',
    email: 'denis@email.com',
    telefone: '(11) 1234-4321',
    areaEspecializacao: 'Sustentabilidade'
  }

  constructor(private firestore: Firestore, 
    private http: HttpClient) { }

  findById(id: string): Observable<Consultor>{
    return this.http.get<Consultor>(`${API_CONFIG.baseUrl}/consultores/${id}`);
  }

  findAll(): Observable<Consultor[]>{
      return this.http.get<Consultor[]>(`${API_CONFIG.baseUrl}/consultores`);
  }

  create(consultor: Consultor): Observable<Consultor>{
      return this.http.post<Consultor>(`${API_CONFIG.baseUrl}/consultores`, consultor);
  }

  update(consultor: Consultor): Observable<Consultor>{
    return this.http.put<Consultor>(`${API_CONFIG.baseUrl}/consultores/${consultor.id}`, consultor);
  }

  delete(id: any): Observable<Consultor>{
      return this.http.delete<Consultor>(`${API_CONFIG.baseUrl}/consultores/${id}`);
    }

  



}
