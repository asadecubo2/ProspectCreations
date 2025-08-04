import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateProspect } from './create-prospect';

describe('CreateProspect', () => {
  let component: CreateProspect;
  let fixture: ComponentFixture<CreateProspect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateProspect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateProspect);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
