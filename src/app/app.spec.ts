import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app';

class IntersectionObserverStub {
  readonly root = null;
  readonly rootMargin = '';
  readonly thresholds: number[] = [];
  constructor(_cb: IntersectionObserverCallback, _init?: IntersectionObserverInit) {}
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] { return []; }
}

describe('App', () => {
  beforeAll(() => {
    const g = globalThis as Record<string, unknown>;
    g['IntersectionObserver'] ??= IntersectionObserverStub;
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      // App's template contains <router-outlet />
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the site owner as the page heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Pawan Kompally');
  });
});
