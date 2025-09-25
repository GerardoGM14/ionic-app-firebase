import { Component, inject } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput, IonButton, IonList, IonLabel } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemsService, Item } from '../services/items.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonItem, IonInput, IonButton, IonList, IonLabel],
  templateUrl: './home.page.html',
})
export class HomePage {
  private itemsSvc = inject(ItemsService);

  items$!: Observable<Item[]>;
  title = '';
  notes = '';

  editingId: string | null = null;

  ngOnInit() {
    this.items$ = this.itemsSvc.list();
  }

  async add() {
    const title = this.title.trim();
    if (!title) return;
    await this.itemsSvc.create({
      title,
      notes: this.notes.trim() || '',
      createdAt: Date.now(),
    });
    this.title = '';
    this.notes = '';
  }

  startEdit(item: Item) {
    this.editingId = item.id!;
    this.title = item.title;
    this.notes = item.notes || '';
  }

  async saveEdit() {
    if (!this.editingId) return;
    await this.itemsSvc.update(this.editingId, {
      title: this.title.trim(),
      notes: this.notes.trim(),
    });
    this.cancelEdit();
  }

  cancelEdit() {
    this.editingId = null;
    this.title = '';
    this.notes = '';
  }

  async del(id?: string) {
    if (!id) return;
    await this.itemsSvc.remove(id);
    if (this.editingId === id) this.cancelEdit();
  }
}
