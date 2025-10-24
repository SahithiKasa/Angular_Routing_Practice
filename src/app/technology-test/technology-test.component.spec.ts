import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnologyTestComponent } from './technology-test.component';

describe('TechnologyTestComponent', () => {
  let component: TechnologyTestComponent;
  let fixture: ComponentFixture<TechnologyTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TechnologyTestComponent]
    });
    fixture = TestBed.createComponent(TechnologyTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
