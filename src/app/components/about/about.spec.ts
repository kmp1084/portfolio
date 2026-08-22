import { ComponentFixture, TestBed } from '@angular/core/testing';

import { About } from './about';

describe('About', () => {
  let component: About;
  let fixture: ComponentFixture<About>;
  const paragraphs = () =>
    (fixture.nativeElement as HTMLElement).querySelectorAll('p');
  const toggle = () =>
    (fixture.nativeElement as HTMLElement).querySelector('.toggle') as HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
    }).compileComponents();

    fixture = TestBed.createComponent(About);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the short version first, collapsed', () => {
    expect(paragraphs().length).toBe(1);
    expect(toggle().getAttribute('aria-expanded')).toBe('false');
    expect(toggle().textContent?.trim()).toBe('Longer version');
  });

  it('expands to the long version when toggled', async () => {
    toggle().click();
    await fixture.whenStable();

    expect(paragraphs().length).toBeGreaterThan(1);
    expect(toggle().getAttribute('aria-expanded')).toBe('true');
    expect(toggle().textContent?.trim()).toBe('Shorter version');
  });

  it('collapses again on a second toggle', async () => {
    toggle().click();
    await fixture.whenStable();
    toggle().click();
    await fixture.whenStable();

    expect(paragraphs().length).toBe(1);
    expect(toggle().getAttribute('aria-expanded')).toBe('false');
  });
});
