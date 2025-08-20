// Destaque do menu conforme a seção visível
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Fade-in nas seções
const animateOnScroll = () => {
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < window.innerHeight - 100) {
      section.classList.add("visible");
    }
  });
};

window.addEventListener("load", animateOnScroll);
window.addEventListener("scroll", animateOnScroll);

// Carrossel de avaliações
const track = document.getElementById("reviewsTrack");
const dots = document.querySelectorAll(".dot");
let currentIndex = 0;

function updateCarousel() {
  const translateX = -currentIndex * (300 + 32);
  track.style.transform = `translateX(${translateX}px)`;
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex);
  });
}

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    currentIndex = parseInt(dot.getAttribute("data-index"));
    updateCarousel();
  });
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % 4;
  updateCarousel();
}, 4000);