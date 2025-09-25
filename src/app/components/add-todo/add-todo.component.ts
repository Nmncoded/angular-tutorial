import { Component, inject } from '@angular/core';
// import { FormsModule } from '@angular/forms';
import { TodosService } from '../../app.service';

@Component({
  selector: 'AddTodoComponent',
  // imports: [FormsModule],
  standalone: false,
  templateUrl: './add-todo.component.html',
  styleUrl: './add-todo.component.css'
})
export class AddTodoComponent {
  private todosService = inject(TodosService);

  title: string = '';
  desc: string = '';

  onSubmit() {
    const todo = {
      sno: Math.random(),
      active: true,
      title: this.title,
      desc: this.desc,
    };
    this.todosService.onTodoAdd(todo);
    this.resetForm();
  }
  resetForm() {
    this.title = '';
    this.desc = '';
  }
}
