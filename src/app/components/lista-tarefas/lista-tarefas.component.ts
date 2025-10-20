import { Component, signal, computed } from '@angular/core';
import { Tarefa } from '../../models/tarefa.model';
import { TarefaComponent } from '../tarefa/tarefa.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  templateUrl: './lista-tarefas.component.html',
  styleUrls: ['./lista-tarefas.component.css'],
  imports: [CommonModule, FormsModule, TarefaComponent], 
})
export class ListaTarefasComponent {
  tarefas = signal<Tarefa[]>([]);
  tituloNovaTarefa = '';

  tarefasPendentes = computed(() =>
    this.tarefas().filter(t => !t.concluida).length
  );

  adicionarTarefa() {
    if (this.tituloNovaTarefa.trim()) {
      const novaTarefa: Tarefa = {
        id: Date.now(),
        titulo: this.tituloNovaTarefa,
        concluida: false,
      };
      this.tarefas.update(tarefas => [...tarefas, novaTarefa]);
      this.tituloNovaTarefa = '';
    }
  }

  marcarComoConcluida(id: number) {
    this.tarefas.update(tarefas =>
      tarefas.map(t =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    );
  }

  removerTarefa(id: number) {
    this.tarefas.update(tarefas => tarefas.filter(t => t.id !== id));
  }
}