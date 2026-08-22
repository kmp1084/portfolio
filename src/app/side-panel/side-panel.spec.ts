import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidePanel } from './side-panel';

/**
 * SidePanel builds an IntersectionObserver in afterNextRender.
 * Test environments do not implement it, so stub it when absent —
 * the same browser-only boundary that keeps it out of the prerender.
 */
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

describe('SidePanel', () => {
  let component: SidePanel;
  let fixture: ComponentFixture<SidePanel>;

  beforeAll(() => {
    const g = globalThis as Record<string, unknown>;
    g['IntersectionObserver'] ??= IntersectionObserverStub;
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidePanel],
    }).compileComponents();

    fixture = TestBed.createComponent(SidePanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a link for every section', () => {
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('nav.sections a');
    expect(links.length).toBe(5);
    expect(links[0].getAttribute('href')).toBe('#about');
  });
});
