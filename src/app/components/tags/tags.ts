import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tags',
  imports: [],
  template: `
    <ul class="tags">
      @for (t of items(); track t) {
        <li>{{ t }}</li>
      }
    </ul>
  `,
  styleUrl: './tags.scss',
})
export class Tags {
  readonly items = input.required<string[]>();
}