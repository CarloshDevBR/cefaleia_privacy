const desktopNavigation = document.querySelector("[data-desktop-nav]");
const mobileNavigation = document.querySelector("[data-mobile-nav]");
const policySections = [...document.querySelectorAll("[data-policy-section]")];

if (desktopNavigation && mobileNavigation) {
  const list = desktopNavigation.querySelector("ol")?.cloneNode(true);
  if (list) mobileNavigation.append(list);
}

const navigationLinks = [...document.querySelectorAll(".toc a")];

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!current) return;

      navigationLinks.forEach((link) => {
        const active = link.hash === `#${current.target.id}`;
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-16% 0px -70%", threshold: [0.05, 0.25, 0.6] },
  );

  policySections.forEach((section) => observer.observe(section));
}

mobileNavigation?.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLAnchorElement)) return;
  mobileNavigation.closest("details")?.removeAttribute("open");
});
