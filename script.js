const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
})

const btnHamburger = document.querySelector('#hamburger');
const menuLista = document.querySelector('.nav-list');
const nav = document.querySelector('#nav');

btnHamburger.addEventListener('click', () => {
    menuLista.classList.toggle('nav-aberto');
})

const menuLinks = document.querySelectorAll('.nav-link');

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        console.log('link clicado');
        menuLista.classList.remove('nav-aberto');
    })
})

document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !btnHamburger.contains(event.target)) {
        menuLista.classList.remove('nav-aberto')
    };
})

const allSections = document.querySelectorAll('section');
const allLinks = document.querySelectorAll('.nav-link')

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            console.log(entry.target.id)

            allLinks.forEach((link) => {
                link.classList.remove('ativo')
            })

            const linkAtivo = document.querySelector(`a[href="#${entry.target.id}"]`)
            if (linkAtivo) {
                linkAtivo.classList.add('ativo')
            }
        }
    })

}, {
    threshold: 0.3
})

allSections.forEach((section) => {
    observer.observe(section)
})
