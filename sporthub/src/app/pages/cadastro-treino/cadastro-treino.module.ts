import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CadastroTreinoPageRoutingModule } from './cadastro-treino-routing.module';

import { CadastroTreinoPage } from './cadastro-treino.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    CadastroTreinoPageRoutingModule
  ],
  declarations: [CadastroTreinoPage]
})
export class CadastroTreinoPageModule {}
