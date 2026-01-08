// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// Active link on scroll
const sections = document.querySelectorAll("section[id]");
const setActiveLink = () => {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const id = section.getAttribute("id");
    const offset = section.offsetTop - 120;
    const height = section.offsetHeight;
    const link = document.querySelector(`.nav a[href="#${id}"]`);
    if (!link) return;
    if (scrollY >= offset && scrollY < offset + height) {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
};
window.addEventListener("scroll", setActiveLink);

// Scroll reveal animations
const animatedElems = document.querySelectorAll(".fade-in, .slide-up");
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

animatedElems.forEach(el => observer.observe(el));

// Projects filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach(card => {
      const category = card.dataset.category;
      const show = filter === "all" || filter === category;
      card.style.display = show ? "block" : "none";
    });
  });
});

// Contact form (demo)
function handleFormSubmit(e) {
  e.preventDefault();
  const status = document.getElementById("form-status");
  status.textContent = "Thanks! This demo form doesn’t send emails yet.";
  status.style.color = "#a5b4fc";

  e.target.reset();
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
