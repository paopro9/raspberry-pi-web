"use strict";

const navigationLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = Array.from(navigationLinks, (link) =>
  document.querySelector(link.getAttribute("href"))
).filter(Boolean);

if ("IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    ".hero-copy, .hero-art, .about-content, .skill-card, .project-card, .contact-panel"
  );
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!prefersReducedMotion) {
    document.documentElement.classList.add("js-enabled");
    revealTargets.forEach((element) => element.classList.add("reveal"));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach((element) => revealObserver.observe(element));
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      const activeSection = visibleSections[0];

      if (!activeSection) return;

      navigationLinks.forEach((link) => {
        if (link.hash === `#${activeSection.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    { rootMargin: "-20% 0px -65% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}
