import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodosNCmpltComponent } from './todos-ncmplt.component';

describe('TodosNCmpltComponent', () => {
  let component: TodosNCmpltComponent;
  let fixture: ComponentFixture<TodosNCmpltComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodosNCmpltComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodosNCmpltComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
