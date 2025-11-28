const swiper = new Swiper(".swiper", {
  // Optional parameters
  direction: "horizontal",
  loop: true,
  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    1200: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
    769: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    480: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});


const tel = document.getElementById("tel");

const im = new Inputmask("+1 (999) 999-99-99");
im.mask(tel);


