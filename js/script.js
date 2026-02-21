// HAMBURGER
const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileOverlay = document.getElementById("mobileOverlay");

  function openMenu() {
    mobileMenu.classList.remove("translate-x-full");
    mobileOverlay.classList.remove("opacity-0", "invisible");
  }

  function closeMenu() {
    mobileMenu.classList.add("translate-x-full");
    mobileOverlay.classList.add("opacity-0", "invisible");
  }

  menuBtn.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", closeMenu);
  mobileOverlay.addEventListener("click", closeMenu);





//  TESTIMONIAL SECTION
document.addEventListener("DOMContentLoaded", function () {

const swiper = new Swiper(".testimonialSwiper", {
  slidesPerView: "auto",
  centeredSlides: true,
  loop: true,
  spaceBetween: 30,
  speed: 600,
  watchSlidesProgress: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  on: {
    init: function () {
      updateText(this);
    },
    slideChange: function () {
      updateText(this);
    },
  },
});

  function updateText(swiperInstance) {
    const activeSlide =
      swiperInstance.slides[swiperInstance.activeIndex];

    if (!activeSlide) return;

    document.getElementById("testimonialText").textContent =
      activeSlide.dataset.text;

    document.getElementById("testimonialName").textContent =
      activeSlide.dataset.name;

    document.getElementById("testimonialRole").textContent =
      activeSlide.dataset.role;
  }

});
