import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RehabPortal } from './rehab-portal';

describe('RehabPortal', () => {
  let component: RehabPortal;
  let fixture: ComponentFixture<RehabPortal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RehabPortal],
    }).compileComponents();

    fixture = TestBed.createComponent(RehabPortal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
