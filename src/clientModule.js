// Client-side module to log menu items
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    setTimeout(() => {
      console.log('=== Top Menu Items ===');
      const topMenuItems = document.querySelectorAll('.navbar__items .navbar__item');
      topMenuItems.forEach((item, index) => {
        const text = item.textContent.trim();
        console.log(`Top Menu ${index + 1}: ${text}`);
      });

      console.log('=== Side Menu Items ===');
      const sideMenuItems = document.querySelectorAll('.menu__list .menu__list-item a');
      if (sideMenuItems.length > 0) {
        sideMenuItems.forEach((item, index) => {
          const text = item.textContent.trim();
          console.log(`Side Menu ${index + 1}: ${text}`);
        });
      } else {
        console.log('No sidebar menu on this page');
      }
    }, 500);
  });
}
