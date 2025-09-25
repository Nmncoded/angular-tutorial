import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { AddTodoComponent } from "./add-todo.component";


@NgModule({
  declarations: [AddTodoComponent],
  exports: [AddTodoComponent],
  imports: [ FormsModule]
})
export class AddTodoModule { }