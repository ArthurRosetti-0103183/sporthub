import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: false
})
export class CadastroPage implements OnInit {
  cadastroForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    this.cadastroForm = this.fb.group({
      nome: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  ngOnInit() {}

  async onCadastro() {
    if (this.cadastroForm.invalid) return;

    const loading = await this.loadingCtrl.create({ message: 'Criando conta...' });
    await loading.present();

    this.authService.register(this.cadastroForm.value).subscribe({
      next: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Cadastro realizado com sucesso! Faça login.',
          duration: 3000,
          color: 'success'
        });
        toast.present();
        this.router.navigate(['/login']);
      },
      error: async (err) => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Erro ao cadastrar. O e-mail já pode estar em uso.',
          duration: 3000,
          color: 'danger'
        });
        toast.present();
      }
    });
  }
}
