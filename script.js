// Ano automático no rodapé
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

const navToggle = document.querySelector(".nav__toggle");
const nav = document.querySelector(".nav");

if (navToggle && nav) {

  nav.classList.remove("nav--open");

  navToggle.addEventListener("click", () => {
    nav.classList.toggle("nav--open");
    document.body.classList.toggle("menu-open");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.remove("nav--open");
      document.body.classList.remove("menu-open");
    }
  });
}


// Scroll suave para botões com data-scroll-to
document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-scroll-to");
    if (!target) return;
    const el = document.querySelector(target);
    if (!el) return;

    const headerOffset = 72;
    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  });
});

// FAQ accordion
const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq__question");
  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    // fecha todos
    faqItems.forEach((it) => it.classList.remove("is-open"));

    // abre o clicado se não estava aberto
    if (!isOpen) {
      item.classList.add("is-open");
    }

  });
 
});

/* ================================
   CONTADOR ANIMADO – NOSSOS NÚMEROS
================================ */

const counters = document.querySelectorAll(".hero__stat-number");

const animateCounter = (counter) => {
  const target = +counter.getAttribute("data-count");
  let current = 0;
  const increment = target / 60;

  const update = () => {
    current += increment;
    if (current < target) {
      counter.textContent = Math.floor(current);
      requestAnimationFrame(update);
    } else {
      counter.textContent =
        target >= 10 ? `+ ${target}` : `+ ${target}k`;
    }
  };

  update();
};

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => observer.observe(counter));


