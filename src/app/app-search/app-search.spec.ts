import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppSearch } from './app-search';

describe('AppSearch', () => {
  let component: AppSearch;
  let fixture: ComponentFixture<AppSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
