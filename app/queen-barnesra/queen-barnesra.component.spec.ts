import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueenBarnesraComponent } from './queen-barnesra.component';

describe('QueenBarnesraComponent', () => {
  let component: QueenBarnesraComponent;
  let fixture: ComponentFixture<QueenBarnesraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QueenBarnesraComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(QueenBarnesraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
