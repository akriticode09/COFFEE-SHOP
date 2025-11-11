const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

// open menu
menuOpenButton.addEventListener("click", () => {
    document.body.classList.add("show-mobile-menu");
});

// close menu
menuCloseButton.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});
navLinks.forEach(link => {
    link.addEventListener("click",() => menuOpenButton.click());
});
// initialize swiper
const swiper = new Swiper('.slider-wrapper', {
    loop:true,
    gradCursor: true,
    spaceBetween: 25,
    // if we need pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    //navigational arrows
    navigation: {
        nextEl: '.swiper-button-next',
        pewvEl: '.swiper-button-prev',
    },
    // respnsive breakpoints
    breakpoints:{
        0:{
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
});