import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-chat-energy-consumption',
  standalone: true,
  templateUrl: './charts.component.html',
  styleUrls: ['./charts.component.css']
})
export class ChartComponentPieEnergyConsumption implements AfterViewInit {
  @ViewChild('myChartPie') myChart!: ElementRef;

  ngAfterViewInit() {
    new Chart(this.myChart.nativeElement, {
      type: 'pie',
      data: {
        labels: [
          'Energia Renovável',
          'Solar',
          'Hidrelétrica',
          'Outras Fontes'
        ],
        datasets: [
          {
            label: 'Distribuição do Consumo de Energia',
            data: [45, 25, 20, 10], 
            backgroundColor: [
              'rgba(34, 197, 94, 0.8)',   
              'rgba(250, 204, 21, 0.8)', 
              'rgba(14, 165, 233, 0.8)', 
              'rgba(107, 114, 128, 0.8)'
            ],
            borderColor: '#fff',
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: {
              color: '#222',
              font: { 
                size: 12,
              },
            }
          },
          title: {
            display: true,
            text: 'Distribuição do Consumo de Energia por Fonte',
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
        }
      }
    });
  }
}
