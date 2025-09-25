import { inject, Injectable } from '@angular/core';
import {
  Firestore, collection, addDoc, collectionData,
  doc, updateDoc, deleteDoc, query, orderBy
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Item {
  id?: string;
  title: string;
  notes?: string;
  createdAt: number;
}

@Injectable({ providedIn: 'root' })
export class ItemsService {
  private firestore = inject(Firestore);

  list(): Observable<Item[]> {
    const col = collection(this.firestore, 'items');               // <- crea refs DENTRO del método
    const q = query(col, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Item[]>;
  }

  create(data: Omit<Item, 'id'>) {
    const col = collection(this.firestore, 'items');               // <- no top-level refs
    return addDoc(col, data);
  }

  update(id: string, data: Partial<Item>) {
    const ref = doc(this.firestore, `items/${id}`);
    return updateDoc(ref, data as any);
  }

  remove(id: string) {
    const ref = doc(this.firestore, `items/${id}`);
    return deleteDoc(ref);
  }
}
