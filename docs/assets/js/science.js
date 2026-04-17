document.addEventListener("DOMContentLoaded", () => {
  const heroSection = document.getElementById("science-hero");
  if (!heroSection) return;

  const heroImage = heroSection.querySelector(".hero-image");
  const heroItems = heroSection.querySelectorAll(".hero-reveal");

  requestAnimationFrame(() => {
    if (heroImage) {
      heroImage.classList.add("is-visible");
    }

    heroItems.forEach((item, index) => {
      setTimeout(
        () => {
          item.classList.add("is-visible");
        },
        250 + index * 200,
      );
    });
  });
});
