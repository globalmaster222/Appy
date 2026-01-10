"use strict"

let burgerIcon = document.querySelector('.actions-header__burger-icon');
let navMenu = document.querySelector('.header__menu');
let actionsHeaderButtons = document.querySelector('.actions-header__buttons');
burgerIcon.addEventListener("click", () => {
    burgerIcon.classList.toggle('active');
    navMenu.classList.toggle('active');
    actionsHeaderButtons.classList.toggle('active');
});

const menuItems = document.querySelectorAll('.menu__item');

menuItems.forEach(item => {
    const link = item.querySelector('.menu__link');
    const subMenu = item.querySelector('.menu__sub-menu');

    // если у пункта нет сабменю (например Pricing) — пропускаем
    if (!subMenu) return;

    link.addEventListener('click', (e) => {
        e.preventDefault();

        // закрываем все другие сабменю
        menuItems.forEach(otherItem => {
            if (otherItem !== item) {
                const otherSubMenu = otherItem.querySelector('.menu__sub-menu');
                otherSubMenu?.classList.remove('active');
            }
        });

        // переключаем текущее
        subMenu.classList.toggle('active');
    });
});

document.addEventListener('click', () => {
    document.querySelectorAll('.menu__sub-menu.active')
        .forEach(menu => menu.classList.remove('active'));
});

menuItems.forEach(item => {
    item.addEventListener('click', e => e.stopPropagation());
});


document.querySelectorAll('.question__text-body').forEach(question => {
    question.addEventListener("click", (event) =>  {
       question.closest('.question').classList.toggle('active');
    });
});




const storiesSlider = new Swiper('.slider-stories', {
    wrapperClass: 'slider-stories__wrapper',
    slideClass: 'slider-stories__slide',
    loop: true,

    navigation: {
        nextEl: '.slider-stories__button-next',
        prevEl: '.slider-stories__button-prev'
    },

    pagination: {
        el: '.swiper-pagination',
    },
});