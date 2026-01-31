import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrandsDashboeardComponent } from './brands-dashboeard.component';

describe('BrandsDashboeardComponent', () => {
  let component: BrandsDashboeardComponent;
  let fixture: ComponentFixture<BrandsDashboeardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BrandsDashboeardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrandsDashboeardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
