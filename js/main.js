document.addEventListener('DOMContentLoaded', () => {
  TT.router.register('dashboard', el => TT.modules.dashboard.render(el));
  TT.router.register('items', el => TT.modules.items.render(el));
  TT.router.register('logs', el => TT.modules.logs.render(el));
  TT.router.register('settings', el => TT.modules.settings.render(el));
  TT.app.init();
});
