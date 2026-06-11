import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { ToastController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: false
})
export class PerfilPage implements OnInit {
  perfilForm: FormGroup;
  usuario: any;

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    private auth: AuthService,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    this.perfilForm = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    this.carregarPerfil();
  }

  carregarPerfil() {
    this.api.getPerfil().subscribe(res => {
      this.usuario = res;
      this.perfilForm.patchValue({
        nome: res.nome,
        email: res.email
      });
    });
  }

  async salvar() {
    if (this.perfilForm.invalid) return;

    const loading = await this.loadingCtrl.create({ message: 'Atualizando...' });
    await loading.present();

    this.api.updatePerfil(this.perfilForm.value).subscribe({
      next: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Perfil atualizado com sucesso!',
          duration: 3000,
          color: 'success'
        });
        toast.present();
        
        // Update local storage user info
        const userStr = localStorage.getItem('sporthub_user');
        if (userStr) {
          const userObj = JSON.parse(userStr);
          userObj.nome = this.perfilForm.value.nome;
          userObj.email = this.perfilForm.value.email;
          localStorage.setItem('sporthub_user', JSON.stringify(userObj));
        }

        this.perfilForm.markAsPristine();
      },
      error: async (err) => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Erro ao atualizar perfil.',
          duration: 3000,
          color: 'danger'
        });
        toast.present();
      }
    });
  }

  logout() {
    this.auth.logout();
  }
}
