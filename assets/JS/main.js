/* =========================
   ELEMENTS
========================= */
const toggles = document.querySelectorAll(".dropdown-toggle");
const menus = document.querySelectorAll(".dropdown-menu");
const overlay = document.getElementById("overlay");

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

/* =========================
   DESKTOP DROPDOWN
========================= */
toggles.forEach(btn => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    const id = this.dataset.menu;
    const menu = document.getElementById(id);

    const isOpen = !menu.classList.contains("hidden");

    // close all
    menus.forEach(m => m.classList.add("hidden"));

    if (isOpen) {
      overlay.style.display = "none";
    } else {
      menu.classList.remove("hidden");
      overlay.style.display = "block";
    }
  });
});

/* Overlay click */
if (overlay) {
  overlay.addEventListener("click", () => {
    menus.forEach(m => m.classList.add("hidden"));
    overlay.style.display = "none";
  });
}

/* =========================
   MOBILE MENU
========================= */
document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.getElementById("menuBtn");
    const closeMenu = document.getElementById("closeMenu");
    const overlay = document.getElementById("overlay");
    const body = document.body;

    // OPEN
    menuBtn.addEventListener("click", () => {
        body.classList.add("menu-open");
    });

    // CLOSE
    const close = () => body.classList.remove("menu-open");

    closeMenu.addEventListener("click", close);
    overlay.addEventListener("click", close);

});

/* =========================
   MOBILE DROPDOWN - products
========================= */
document.addEventListener("DOMContentLoaded", () => {

    const toggles = document.querySelectorAll(".mobile-toggle");

    toggles.forEach(btn => {
        btn.addEventListener("click", () => {

            const targetId = btn.dataset.menu;
            const target = document.getElementById(targetId);
            const icon = btn.querySelector("i");

            // Close all others
            document.querySelectorAll(".mobile-dropdown").forEach(menu => {
                if (menu !== target) menu.classList.add("hidden");
            });

            document.querySelectorAll(".mobile-toggle i").forEach(i => {
                if (i !== icon) i.classList.remove("rotate-icon");
            });

            // Toggle current
            target.classList.toggle("hidden");
            icon.classList.toggle("rotate-icon");
        });
    });

});

/* =========================
   SWIPER INIT
========================= */

// Testimonials slider
const testimonialSlider = document.querySelector(".testimonials__slider");

if (testimonialSlider) {
  new Swiper(".testimonials__slider", {
    slidesPerView: 1,
    spaceBetween: 30,

    autoplay: {
      delay: 1000,
      disableOnInteraction: false,
    },

    pagination: {
      el: ".testimonials__pagination",
      clickable: true,
    },

    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });
}

// Hero slider
const heroSlider = document.querySelector(".hero__slider");

if (heroSlider) {
  new Swiper(".hero__slider", {
    loop: true,
    speed: 1200,

    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },

    navigation: {
      nextEl: ".hero__next",
      prevEl: ".hero__prev",
    },
  });
}

/* =========================
   LOCATION DROPDOWN
========================= */

const locationBtn = document.querySelector(".location__btn");
const locationMenu = document.querySelector(".location__menu");

if (locationBtn && locationMenu) {
  locationBtn.addEventListener("click", () => {
    locationMenu.classList.toggle("active");
  });
}