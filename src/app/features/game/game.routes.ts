export const GAME_ROUTES = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/game.page').then(m => m.GamePage)
  }
];