import { Injectable } from '@angular/core';
import { Consultor } from '../models/consultor';
import { Observable } from 'rxjs';
import { Firestore, collection, collectionData, query, orderBy, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';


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

  constructor(private firestore: Firestore ) { }

  getAllConsultors(): Observable<Consultor[]> {
    const consultoresCol = collection(this.firestore, 'consultores');
    const consultoresQuery = query(consultoresCol, orderBy('nome'));
    return collectionData(consultoresQuery, { idField: 'id' }) as Observable<Consultor[]>;
  }

  create( consultor: Consultor ){
    const consultoresCol = collection(this.firestore, 'consultores');
    const { id, ...payload } = consultor;
    return addDoc(consultoresCol, payload);
  }

  update(consultorId: string, consultor: Consultor){
    const consultorDoc = doc(this.firestore, 'consultores', consultorId);
    return updateDoc(consultorDoc, consultor as any);
  }

  deleteUser(consultorId: string){
    const consultorDoc = doc(this.firestore, 'consultores', consultorId);
    return deleteDoc(consultorDoc);
  }

}
