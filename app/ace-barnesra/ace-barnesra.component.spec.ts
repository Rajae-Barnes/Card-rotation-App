import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AceBarnesraComponent } from './ace-barnesra.component';

describe('AceBarnesraComponent', () => {
  let component: AceBarnesraComponent;
  let fixture: ComponentFixture<AceBarnesraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AceBarnesraComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AceBarnesraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
