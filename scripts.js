// Navbar
const toggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const icon = toggle.querySelector("i");

// Toggle buka/tutup
toggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  // Ganti icon (☰ ↔ X)
  if (navMenu.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});

// Klik menu → auto close (mobile)
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});

// Animasi Profile
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

// Target semua elemen
const elements = document.querySelectorAll(
  ".profile-image, .profile-content, .box",
);

elements.forEach((el) => observer.observe(el));

