import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChartComponentSales } from './charts.components';

describe('Charts', () => {
  let component: ChartComponentSales;
  let fixture: ComponentFixture<ChartComponentSales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChartComponentSales]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartComponentSales);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
