import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChartComponentEnergy } from './charts.components';

describe('Charts', () => {
  let component: ChartComponentEnergy;
  let fixture: ComponentFixture<ChartComponentEnergy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChartComponentEnergy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartComponentEnergy);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
