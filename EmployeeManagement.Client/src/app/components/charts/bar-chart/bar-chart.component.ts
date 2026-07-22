import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild
} from '@angular/core';

import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title
} from 'chart.js';

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title
);

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [],
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.css']
})
export class BarChartComponent implements AfterViewInit {

  @ViewChild('chartCanvas')
  chartCanvas!: ElementRef<HTMLCanvasElement>;

  chart!: Chart;

  ngAfterViewInit(): void {

    this.chart = new Chart(this.chartCanvas.nativeElement, {

      type: 'bar',

      data: {
        labels: [
          'IT',
          'HR',
          'Sales',
          'Finance',
          'Marketing'
        ],

        datasets: [
          {
            label: 'Employees',

            data: [
              32,
              18,
              25,
              12,
              15
            ],

            backgroundColor: [
              '#3B82F6',
              '#60A5FA',
              '#2563EB',
              '#93C5FD',
              '#1D4ED8'
            ],

            borderRadius: 8,

            borderSkipped: false,

            barThickness: 40
          }
        ]
      },

      options: {

        responsive: true,

        maintainAspectRatio: false,

        animation: {
          duration: 1200
        },

        plugins: {

          legend: {
            display: false
          },

          title: {
            display: true,

            text: 'Employees by Department',

            color: '#000000',

            font: {
              size: 20,

              weight: 700
            }
          },

          tooltip: {
            backgroundColor: '#111827',

            padding: 12,

            cornerRadius: 10
          }

        },

        scales: {

          x: {

            grid: {
              display: false
            },

            ticks: {

              color: '#000000',

              font: {
                size: 14,

                weight: 600
              }

            }

          },

          y: {

            beginAtZero: true,

            grid: {

              color: '#EEF2F7'

            },

            ticks: {

              color: '#000000',

              stepSize: 10,

              font: {

                size: 13,

                weight: 600

              }

            }

          }

        }

      }

    });

  }

}