import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectBudgetPageComponent } from './select-budget-page.component';

describe('SelectBudgetPageComponent', () => {
  let component: SelectBudgetPageComponent;
  let fixture: ComponentFixture<SelectBudgetPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SelectBudgetPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectBudgetPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
