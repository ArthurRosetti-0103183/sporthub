import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  usuario: any;
  estatisticas: any = {};
  ultimosTreinos: any[] = [];

  constructor(private api: ApiService, private auth: AuthService) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.carregarDados();
  }

  carregarDados() {
    const userStr = localStorage.getItem('sporthub_user');
    if (userStr) {
      this.usuario = JSON.parse(userStr);
    }

    this.api.getEstatisticas().subscribe(res => {
      this.estatisticas = res;
    });

    this.api.getTreinos().subscribe(res => {
      this.ultimosTreinos = res.slice(0, 3); // Pegar os 3 últimos
    });
  }

  logout() {
    this.auth.logout();
  }
}
