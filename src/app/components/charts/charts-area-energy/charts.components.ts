import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-chart-energy',
  standalone: true,
  templateUrl: './charts.component.html',
  styleUrls: ['./charts.component.css']
})
export class ChartComponentEnergy implements AfterViewInit {
  @ViewChild('myChartEnergy') myChart!: ElementRef;

  ngAfterViewInit() {
    new Chart(this.myChart.nativeElement, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
        datasets: [
          {
            label: 'Consumo de Energia (kWh)',
            data: [320, 280, 300, 260, 310, 290, 270],
            backgroundColor: 'rgba(34, 197, 94, 0.2)',
            borderColor: 'rgba(34, 197, 94, 1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: 'rgba(34, 197, 94, 1)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgba(34, 197, 94, 1)'
          },
          {
            label: 'Energia Renovável (kWh)',
            data: [120, 150, 130, 170, 160, 140, 180],
            backgroundColor: 'rgba(14, 165, 233, 0.2)',
            borderColor: 'rgba(14, 165, 233, 1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: 'rgba(14, 165, 233, 1)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgba(14, 165, 233, 1)'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            labels: {
              color: '#555',
              font: { size: 12 }
            }
          },
          title: {
            display: true,
            text: 'Consumo de Energia Mensal',
            color: '#222',
            font: {
              size: 16,
              weight: 'lighter'
            },
            align: 'start',
            padding: {
              top: 10,
              bottom: 20
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: '#222',
              font: {
                size: 12
              }
            },
            grid: {
              color: 'rgba(0,0,0,0.05)'
            }
          },
          y: {
            ticks: {
              color: '#222'
            },
            grid: {
              color: 'rgba(0,0,0,0.05)'
            }
          }
        }
      }
    });
  }
}
