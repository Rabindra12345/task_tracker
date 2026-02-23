import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Taskitems } from './taskitems';

describe('Taskitems', () => {
  let component: Taskitems;
  let fixture: ComponentFixture<Taskitems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Taskitems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Taskitems);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
