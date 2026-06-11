import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-treinos',
  templateUrl: './treinos.page.html',
  styleUrls: ['./treinos.page.scss'],
  standalone: false
})
export class TreinosPage implements OnInit {
  treinos: any[] = [];

  constructor(private api: ApiService) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.carregarTreinos();
  }

  carregarTreinos(event?: any) {
    this.api.getTreinos().subscribe(res => {
      this.treinos = res;
      if (event) event.target.complete();
    }, err => {
      if (event) event.target.complete();
    });
  }

  doRefresh(event: any) {
    this.carregarTreinos(event);
  }
}
