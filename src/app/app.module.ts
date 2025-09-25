import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { AppComponent } from "./app.component";
import { RouterModule } from "@angular/router";
import { routes } from "./app.routes";
import { provideZoneChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { TodoItemComponent } from "./components/todo-item/todo-item.component";
import { AddTodoComponent } from "./components/add-todo/add-todo.component";
import { TodosComponent } from "./components/todos/todos.component";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@NgModule({
  declarations: [ // standalone: false will be added here
    AppComponent,
    TodosComponent,
    TodoItemComponent, 
    AddTodoComponent
  ],
  imports: [ // standalone: true will be added here
    BrowserModule,
    RouterModule.forRoot(routes),
    CommonModule, 
    FormsModule,
  ],
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }