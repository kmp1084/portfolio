import { Component, computed, signal } from '@angular/core';
import { profile } from '../../content/profile';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  private readonly about = profile.about;

  protected readonly expanded = signal(false);

  protected readonly paragraphs = computed(() =>
    this.expanded() ? this.about.full : this.about.short
  );
}