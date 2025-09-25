import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Todo } from './Todo';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
  private todos: Todo[] = [];
  private readonly platformId: Object;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.platformId = platformId;
    this.loadTodos();
  }

  private loadTodos(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedTodos = localStorage.getItem('todos');
      if (savedTodos) {
        this.todos = JSON.parse(savedTodos);
      }
    }
  }

  private saveTodos(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('todos', JSON.stringify(this.todos));
    }
  }

  onTodoDelete(todo: Todo) {
    this.todos = this.todos.filter(t => t.sno !== todo.sno);
    this.saveTodos();
  }

  onTodoAdd(todo: Todo) {
    this.todos.unshift(todo);
    this.saveTodos();
  }

  onTodoToggle(todo: Todo) {
    this.todos = this.todos.map(t => t.sno === todo.sno ? { ...t, active: !t.active } : t);
    this.saveTodos();
  }

  getTodos(): Todo[] {
    return this.todos;
  }
}