import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertDialogue } from './alert-dialogue';

describe('AlertDialogue', () => {
  let component: AlertDialogue;
  let fixture: ComponentFixture<AlertDialogue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlertDialogue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlertDialogue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
