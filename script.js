/* ============================================================
   MESSAGING MATRIX - Minimal JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const headerLogo = document.querySelector('.logo-header');
  const heroLogo = document.getElementById('hero-logo');

  if (header && headerLogo && heroLogo) {
    const updateHeaderLogo = () => {
      const heroLogoRect = heroLogo.getBoundingClientRect();
      const heroLogoBottom = heroLogoRect.bottom;

      // Show header logo when hero logo scrolls out of view
      if (heroLogoBottom < 60) {
        headerLogo.classList.add('visible');
        header.style.boxShadow = '0 1px 0 rgba(0,0,0,0.05)';
      } else {
        headerLogo.classList.remove('visible');
        header.style.boxShadow = 'none';
      }
    };

    window.addEventListener('scroll', updateHeaderLogo);
    updateHeaderLogo(); // Initial check
  }
});
