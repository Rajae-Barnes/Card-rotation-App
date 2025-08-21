import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KingBarnesraComponent } from './king-barnesra.component';

describe('KingBarnesraComponent', () => {
  let component: KingBarnesraComponent;
  let fixture: ComponentFixture<KingBarnesraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [KingBarnesraComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(KingBarnesraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
