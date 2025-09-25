import { NgModule } from "@angular/core";
import { TodosComponent } from "./todos.component";
// import { TodoItemComponent } from "../todo-item/todo-item.component";
import { AddTodoComponent } from "../add-todo/add-todo.component";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TodoItemModule } from "../todo-item/todo-item.module";
import { AddTodoModule } from "../add-todo/add-todo.module";


@NgModule({
  declarations: [TodosComponent],
  exports: [TodosComponent],
  imports: [CommonModule, FormsModule, TodoItemModule, AddTodoModule]
})
export class TodosModule { }