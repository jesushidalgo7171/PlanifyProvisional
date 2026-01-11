import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SinginComponent } from './sigin.component';

describe('SiginComponent', () => {
  let component: SinginComponent;
  let fixture: ComponentFixture<SinginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SinginComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SinginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
