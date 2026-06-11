import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-cadastro-treino',
  templateUrl: './cadastro-treino.page.html',
  styleUrls: ['./cadastro-treino.page.scss'],
  standalone: false
})
export class CadastroTreinoPage implements OnInit {
  treinoForm: FormGroup;
  modalidades: any[] = [];

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    private router: Router,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    this.treinoForm = this.fb.group({
      modalidade: ['', Validators.required],
      data: [new Date().toISOString().split('T')[0], Validators.required],
      duracao: ['', [Validators.required, Validators.min(1)]],
      observacoes: ['']
    });
  }

  ngOnInit() {
    this.api.getModalidades().subscribe(res => {
      this.modalidades = res;
    });
  }

  async salvar() {
    if (this.treinoForm.invalid) return;

    const loading = await this.loadingCtrl.create({ message: 'Salvando...' });
    await loading.present();

    this.api.addTreino(this.treinoForm.value).subscribe({
      next: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Treino registrado com sucesso!',
          duration: 3000,
          color: 'success'
        });
        toast.present();
        this.router.navigate(['/tabs/treinos']);
      },
      error: async (err) => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Erro ao registrar treino.',
          duration: 3000,
          color: 'danger'
        });
        toast.present();
      }
    });
  }
}
