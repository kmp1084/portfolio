import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tags } from './tags';

describe('Tags', () => {
  let component: Tags;
  let fixture: ComponentFixture<Tags>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tags],
    }).compileComponents();

    fixture = TestBed.createComponent(Tags);
    // `items` is input.required — reading it before it is set throws
    fixture.componentRef.setInput('items', ['Java', 'Spring Boot']);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders one list item per tag', () => {
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('li');
    expect(items.length).toBe(2);
    expect(items[0].textContent?.trim()).toBe('Java');
  });
});
