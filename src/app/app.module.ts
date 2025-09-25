import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { AppComponent } from "./app.component";
import { RouterModule } from "@angular/router";
import { routes } from "./app.routes";
import { provideZoneChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
// import { TodoItemComponent } from "./components/todo-item/todo-item.component";
// import { AddTodoComponent } from "./components/add-todo/add-todo.component";
// import { TodosComponent } from "./components/todos/todos.component";
// import { CommonModule } from "@angular/common";
// import { FormsModule } from "@angular/forms";
import { TodosModule } from "./components/todos/todos.module";
import { AboutModule } from "./components/about/about.module";
// import { AboutComponent } from "./components/about/about.component";

@NgModule({
  declarations: [ // standalone: false will be added here
    AppComponent,
    // AboutComponent,
    // TodosComponent,
    // TodoItemComponent, 
    // AddTodoComponent
  ],
  imports: [ // standalone: true will be added here
    BrowserModule,
    RouterModule.forRoot(routes),
    // CommonModule, 
    // FormsModule,
    TodosModule,
    AboutModule
  ],
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }