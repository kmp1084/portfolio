import { Component } from '@angular/core';
import { projects } from '../../content/projects';
import { Tags } from '../tags/tags';

@Component({
  selector: 'app-projects',
  imports: [Tags],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly items = projects.filter(p => p.featured);
}