function toggleMenu() {
    const nav = document.querySelector('.main-nav');
    nav.classList.toggle('active');
}

function hideSidebar() {
    const nav = document.querySelector('.main-nav');
    nav.classList.remove('active');
}