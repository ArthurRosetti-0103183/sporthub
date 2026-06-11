import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-desempenho',
  templateUrl: './desempenho.page.html',
  styleUrls: ['./desempenho.page.scss'],
  standalone: false
})
export class DesempenhoPage implements OnInit, AfterViewInit {
  chart: any;
  semDados: boolean = false;

  constructor(private api: ApiService) { }

  ngOnInit() {
  }

  ngAfterViewInit() {
    // ionViewWillEnter is better for Ionic tabs
  }

  ionViewWillEnter() {
    this.carregarDados();
  }

  carregarDados() {
    this.api.getEvolucao().subscribe(res => {
      if (res && res.length > 0) {
        this.semDados = false;
        const labels = res.map((r: any) => r.modalidade);
        const data = res.map((r: any) => r.total_duracao);
        this.renderChart(labels, data);
      } else {
        this.semDados = true;
      }
    });
  }

  renderChart(labels: string[], data: number[]) {
    if (this.chart) {
      this.chart.destroy();
    }

    const ctx = document.getElementById('evolucaoChart') as HTMLCanvasElement;
    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          label: 'Minutos Treinados',
          data: data,
          backgroundColor: [
            '#2dd36f',
            '#3880ff',
            '#ffc409',
            '#eb445a',
            '#92949c'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
          }
        }
      }
    });
  }
}
