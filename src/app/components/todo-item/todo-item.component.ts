import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../Todo';
import { FormsModule } from '@angular/forms';
import { TodosService } from '../../app.service';

@Component({
  selector: 'TodoItemComponent',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css'
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  private todosService = inject(TodosService);

  onDelete(todo: Todo) {
    this.todosService.onTodoDelete(todo);
  }
  onToggle(todo: Todo) {
    this.todosService.onTodoToggle(todo);
  }
}
