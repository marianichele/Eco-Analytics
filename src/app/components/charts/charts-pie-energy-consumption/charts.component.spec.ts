import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChartComponentPieEnergyConsumption } from './charts.components';

describe('Charts', () => {
  let component: ChartComponentPieEnergyConsumption;
  let fixture: ComponentFixture<ChartComponentPieEnergyConsumption>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChartComponentPieEnergyConsumption]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartComponentPieEnergyConsumption);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
