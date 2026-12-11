document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("aboutYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const animatedItems = document.querySelectorAll(
    ".about-hero-text, .about-portrait, .about-section, .interest-card, .about-closing"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animatedItems.forEach(item => {
    item.classList.add("about-reveal");
    observer.observe(item);
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});