import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './components/sidebar/sidebar';
import { TopNav } from './components/top-nav/top-nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar, TopNav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('employeeMS-UI');
}
