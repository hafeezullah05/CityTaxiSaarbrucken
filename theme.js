document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('cts_theme') || 'dark';
    document.body.classList.toggle('light', savedTheme === 'light');

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light');
      localStorage.setItem('cts_theme', isLight ? 'light' : 'dark');
    });
});
