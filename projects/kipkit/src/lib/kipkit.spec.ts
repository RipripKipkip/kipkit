import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Kipkit } from './kipkit';

describe('Kipkit', () => {
  let component: Kipkit;
  let fixture: ComponentFixture<Kipkit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kipkit],
    }).compileComponents();

    fixture = TestBed.createComponent(Kipkit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
