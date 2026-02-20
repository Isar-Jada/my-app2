import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { UserInteraction } from './user-interaction/user-interaction';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomeComponent, UserInteraction],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('my-app');
}
