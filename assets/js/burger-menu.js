"use strict";

const burgerMenuIcon = document.querySelector('.header__burger-menu');
const burgerMenuList = document.querySelector('.header__burger-menu-list');

burgerMenuIcon.addEventListener('click', () => {
    burgerMenuList.classList.toggle('header__burger-menu-list--active');
});