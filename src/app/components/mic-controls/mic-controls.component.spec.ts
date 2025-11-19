import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MicControlsComponent } from './mic-controls.component';

describe('MicControlsComponent', () => {
  let component: MicControlsComponent;
  let fixture: ComponentFixture<MicControlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MicControlsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MicControlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
