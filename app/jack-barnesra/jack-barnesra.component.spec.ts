import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JackBarnesraComponent } from './jack-barnesra.component';

describe('JackBarnesraComponent', () => {
  let component: JackBarnesraComponent;
  let fixture: ComponentFixture<JackBarnesraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [JackBarnesraComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(JackBarnesraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
