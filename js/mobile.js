document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const overlay = document.getElementById('mobile-overlay');

    const isOpen = () => mainNav?.classList.contains('mobile-open');

    const closeMenu = () => {
        mainNav?.classList.remove('mobile-open');
        overlay?.classList.remove('active');
        menuToggle?.classList.remove('active');
        document.body.classList.remove('no-scroll');
        menuToggle?.setAttribute('aria-expanded', 'false');
        menuToggle?.setAttribute('aria-label', 'Open menu');
    };

    const openMenu = () => {
        mainNav?.classList.add('mobile-open');
        overlay?.classList.add('active');
        menuToggle?.classList.add('active');
        document.body.classList.add('no-scroll');
        menuToggle?.setAttribute('aria-expanded', 'true');
        menuToggle?.setAttribute('aria-label', 'Close menu');
    };

    const toggleMenu = () => {
        if (isOpen()) closeMenu();
        else openMenu();
    };

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    overlay?.addEventListener('click', closeMenu);

    mainNav?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) closeMenu();
    });
});
