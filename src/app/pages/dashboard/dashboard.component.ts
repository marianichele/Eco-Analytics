import { Component } from '@angular/core';
import { StatsCardComponent } from '../../components/stats-card/stats-card.component';
import { ChartComponentSales } from '../../components/charts/charts-bar-sales/charts.components';
import { ChartComponentEnergy } from '../../components/charts/charts-area-energy/charts.components';
import { ChartComponentPieEnergyConsumption } from '../../components/charts/charts-pie-energy-consumption/charts.components';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatsCardComponent, ChartComponentSales, ChartComponentEnergy, ChartComponentPieEnergyConsumption],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})  
export class DashboardComponent {}
