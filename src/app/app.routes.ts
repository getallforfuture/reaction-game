import { Routes } from '@angular/router';

export const routes: Routes = [
   {
    path: '',
    loadChildren: () =>
      import('./features/game/game.routes')
        .then(m => m.GAME_ROUTES)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
