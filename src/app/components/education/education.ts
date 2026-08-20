import { Component } from '@angular/core';
import { education } from '../../content/education';

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  protected readonly items = education;
}