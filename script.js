document.addEventListener("DOMContentLoaded", () => {
  // Smooth rotating role line
  const role = document.getElementById("typed-role");
  const roles = ["C++ Programmer", "Problem Solver", "Software Developer in Progress", "Computer Science Student"];
  if (role && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let index = 0, deleting = false, position = roles[0].length;
    const tick = () => {
      const word = roles[index];
      position += deleting ? -1 : 1;
      role.textContent = word.slice(0, position);
      let delay = deleting ? 42 : 78;
      if (!deleting && position >= word.length) { deleting = true; delay = 1350; }
      else if (deleting && position <= 0) { deleting = false; index = (index + 1) % roles.length; delay = 280; }
      window.setTimeout(tick, delay);
    };
    window.setTimeout(tick, 1500);
  }

  // Reveal sections as they enter the viewport
  const revealTargets = document.querySelectorAll(".section, .quick-facts, .contact-section, .project-card, .skill-card");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach(el => el.classList.add("reveal"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  }

  const backTop = document.querySelector(".back-top");
  const toggleBackTop = () => backTop?.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", toggleBackTop, { passive: true });
  toggleBackTop();
});
