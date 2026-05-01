import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectRegistration } from './project-registration';

describe('ProjectRegistration', () => {
  let component: ProjectRegistration;
  let fixture: ComponentFixture<ProjectRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
