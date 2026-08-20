import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidePanel } from './side-panel/side-panel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidePanel],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portfolio');
}
