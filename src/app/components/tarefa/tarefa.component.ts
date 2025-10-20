import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Tarefa } from '../../models/tarefa.model';

@Component({
  selector: 'app-tarefa',
  standalone: true,
  templateUrl: './tarefa.component.html',
  styleUrls: ['./tarefa.component.css'],
})
export class TarefaComponent {
  @Input() tarefa!: Tarefa;
  @Output() concluida = new EventEmitter<number>();
  @Output() remover = new EventEmitter<number>();

  toggleConcluida() {
    this.concluida.emit(this.tarefa.id);
  }

  removerTarefa() {
    this.remover.emit(this.tarefa.id);
  }
}