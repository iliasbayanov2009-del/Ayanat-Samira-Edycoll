// 1. Іздеу: мамандықтар мен жаңалықтарды сүзу
const search = document.querySelector('.nav-actions input');
const cards = document.querySelectorAll('.card, .news-card');
const empty = document.querySelector('.no-results');

search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase('kk');
    let found = 0;

    cards.forEach(card => {
        const text = card.querySelector('h3').textContent + ' ' + card.querySelector('p').textContent;
        const match = text.toLocaleLowerCase('kk').includes(query);
        card.hidden = !match;
        if (match) found++;
    });

    empty.hidden = found > 0;
});

// Enter басқанда бірінші табылған нәтижеге өту
search.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || !search.value.trim()) return;
    const first = document.querySelector('.card:not([hidden]), .news-card:not([hidden])');
    (first || empty).scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// 2. Телефондағы ашылмалы мәзір
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.navigation nav');

function setMenu(open) {
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', open);
}

menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', event => {
    if (event.target.matches('a')) setMenu(false);
});

// 3. Белсенді бөлімді белгілеу және «Жоғарыға» батырмасы
const links = document.querySelectorAll('.navigation nav a');
const toTop = document.querySelector('.to-top');
const sections = ['specialties', 'news'].map(id => document.getElementById(id));

function onScroll() {
    let current = '#';
    sections
        .slice()
        .sort((a, b) => a.offsetTop - b.offsetTop)
        .forEach(section => {
            if (section.getBoundingClientRect().top < window.innerHeight / 2) {
                current = '#' + section.id;
            }
        });

    // «Жеке кабинет» сілтемесі де "#" болғандықтан, тек біріншісі белгіленеді
    const active = [...links].find(link => link.getAttribute('href') === current);
    links.forEach(link => link.classList.toggle('active', link === active));

    toTop.hidden = window.scrollY < 300;
}

window.addEventListener('scroll', onScroll);
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
onScroll();
