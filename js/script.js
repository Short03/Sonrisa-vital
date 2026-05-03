document.addEventListener('DOMContentLoaded', () => {
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            navbar.classList.remove('hide');
            return;
        }

        if (currentScroll > lastScroll) {
            navbar.classList.add('hide');
        } else {
            navbar.classList.remove('hide');
        }

        lastScroll = currentScroll;
    });
});