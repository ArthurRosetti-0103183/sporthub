import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../pages/home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'modalidades',
        loadChildren: () => import('../pages/modalidades/modalidades.module').then(m => m.ModalidadesPageModule)
      },
      {
        path: 'treinos',
        loadChildren: () => import('../pages/treinos/treinos.module').then(m => m.TreinosPageModule)
      },
      {
        path: 'desempenho',
        loadChildren: () => import('../pages/desempenho/desempenho.module').then(m => m.DesempenhoPageModule)
      },
      {
        path: 'perfil',
        loadChildren: () => import('../pages/perfil/perfil.module').then(m => m.PerfilPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
