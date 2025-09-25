import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoItemComponent } from '../todo-item/todo-item.component';
import { AddTodoComponent } from '../add-todo/add-todo.component';
import { TodosService } from '../../app.service';

@Component({
  selector: 'TodosComponent',
  standalone: true,
  imports: [CommonModule, TodoItemComponent, AddTodoComponent],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.css'
})
export class TodosComponent {
  
  title = 'todos works!';

  constructor(private todosService: TodosService) {}


  get todos() {
    return this.todosService.getTodos();
  }
}
