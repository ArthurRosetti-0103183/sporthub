import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-esqueci-senha',
  templateUrl: './esqueci-senha.page.html',
  styleUrls: ['./esqueci-senha.page.scss'],
  standalone: false
})
export class EsqueciSenhaPage implements OnInit {
  recuperarForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    this.recuperarForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {}

  async onRecuperar() {
    if (this.recuperarForm.invalid) return;

    const loading = await this.loadingCtrl.create({ message: 'Enviando...' });
    await loading.present();

    this.authService.recuperarSenha(this.recuperarForm.value.email).subscribe({
      next: async (res) => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: res.message || 'Instruções enviadas para seu e-mail.',
          duration: 3000,
          color: 'success'
        });
        toast.present();
        this.router.navigate(['/login']);
      },
      error: async (err) => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Erro ao solicitar recuperação. Verifique o e-mail.',
          duration: 3000,
          color: 'danger'
        });
        toast.present();
      }
    });
  }
}
