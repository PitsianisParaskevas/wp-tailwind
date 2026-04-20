document.addEventListener("DOMContentLoaded", () => {
  // hero-section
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

  // proof-section
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;

  gsap.registerPlugin(ScrollTrigger);

  const section = document.querySelector("#our-way-story");
  const steps = gsap.utils.toArray(".story-step");
  const bgs = gsap.utils.toArray(".story-bg");

  // Set initial positions
  gsap.set(steps, { opacity: 0, y: 40 });
  gsap.set(steps[0], { opacity: 1, y: 0 });

  gsap.set(bgs, { scale: 1.08 });
  gsap.set(bgs[0], { opacity: 1, scale: 1 });
  gsap.set(bgs.slice(1), { opacity: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.2,
    },
  });

  // STEP 1 -> STEP 2
  tl.to(
    steps[0],
    {
      opacity: 0,
      y: -30,
      duration: 1,
    },
    1,
  )
    .to(
      bgs[0],
      {
        opacity: 0,
        scale: 1.12,
        duration: 1.2,
      },
      1,
    )
    .to(
      bgs[1],
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
      },
      1,
    )
    .to(
      steps[1],
      {
        opacity: 1,
        y: 0,
        duration: 1,
      },
      1.15,
    );

  // STEP 2 -> STEP 3
  tl.to(
    steps[1],
    {
      opacity: 0,
      y: -30,
      duration: 1,
    },
    2.2,
  )
    .to(
      bgs[1],
      {
        opacity: 0,
        scale: 1.12,
        duration: 1.2,
      },
      2.2,
    )
    .to(
      bgs[2],
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
      },
      2.2,
    )
    .to(
      steps[2],
      {
        opacity: 1,
        y: 0,
        duration: 1,
      },
      2.35,
    );
});
