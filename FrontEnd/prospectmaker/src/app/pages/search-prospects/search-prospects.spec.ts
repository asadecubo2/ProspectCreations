import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchProspects } from './search-prospects';

describe('SearchProspects', () => {
  let component: SearchProspects;
  let fixture: ComponentFixture<SearchProspects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchProspects]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchProspects);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
