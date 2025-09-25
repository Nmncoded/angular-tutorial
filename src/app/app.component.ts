import { Component } from '@angular/core';
import { TodosService } from './app.service';
// import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: false,
  // imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'todo';
  constructor(private todosService: TodosService) {}
}
