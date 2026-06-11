import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-modalidades',
  templateUrl: './modalidades.page.html',
  styleUrls: ['./modalidades.page.scss'],
  standalone: false
})
export class ModalidadesPage implements OnInit {
  modalidades: any[] = [];

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.carregarModalidades();
  }

  carregarModalidades() {
    this.api.getModalidades().subscribe(res => {
      this.modalidades = res;
    });
  }

  getIcon(nome: string): string {
    const map: any = {
      'Futebol': 'football',
      'Basquete': 'basketball',
      'Vôlei': 'volleyball',
      'Corrida': 'walk',
      'Academia': 'barbell'
    };
    return map[nome] || 'fitness';
  }
}
