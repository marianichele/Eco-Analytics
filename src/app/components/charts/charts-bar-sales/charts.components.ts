import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-chart-sales',
  standalone: true,
  templateUrl: './charts.component.html',
  styleUrls: ['./charts.component.css']
})
export class ChartComponentSales implements AfterViewInit {
  @ViewChild('myChart') myChart!: ElementRef;

  ngAfterViewInit() {
    new Chart(this.myChart.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
        datasets: [
          {
            label: 'Vendas',
            data: [12, 19, 8, 15, 22],
            backgroundColor: 'rgba(34, 197, 94, 0.6)',
            borderRadius: 6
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
              font: {
                size: 12
              }
            }
          },
          title: {
            display: true,
            text: 'Vendas Mensais',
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
              color: '#666'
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
