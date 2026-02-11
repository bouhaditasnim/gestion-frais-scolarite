import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FraisForm } from './frais-form';

describe('FraisForm', () => {
  let component: FraisForm;
  let fixture: ComponentFixture<FraisForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FraisForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FraisForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
