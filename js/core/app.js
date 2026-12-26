const TT = window.TT || {};
TT.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    TT.router.init();
  },
  applyTheme() {
    let t = TT.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = TT.storage.getSettings(); s.theme = theme; TT.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    TT.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for TimeTrack' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    TT.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    TT.utils.toast('Sample data loaded', 'success');
    TT.router.navigate('dashboard');
  }
};
window.TT = TT;
