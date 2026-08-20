import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { profile } from '../content/profile';

@Component({
  selector: 'app-side-panel',
  imports: [],
  templateUrl: './side-panel.html',
  styleUrl: './side-panel.scss',
})
export class SidePanel {
  protected readonly profile = profile;

  protected readonly sections = [
    { id: 'about',      label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects',   label: 'Projects' },
    { id: 'education',  label: 'Education' },
    { id: 'contact',    label: 'Contact' },
  ];

  protected readonly activeId = signal('about');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const visible = new Set<string>();

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target.id);
            else visible.delete(entry.target.id);
          }
          const topmost = this.sections.find((s) => visible.has(s.id));
          if (topmost) this.activeId.set(topmost.id);
        },
        { rootMargin: '-25% 0px -60% 0px' }
      );

      for (const s of this.sections) {
        const el = document.getElementById(s.id);
        if (el) observer.observe(el);
      }

      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}