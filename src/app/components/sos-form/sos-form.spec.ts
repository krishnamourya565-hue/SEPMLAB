import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SosForm } from './sos-form';

describe('SosForm', () => {
  let component: SosForm;
  let fixture: ComponentFixture<SosForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SosForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SosForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
