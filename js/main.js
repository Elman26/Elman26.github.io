const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-navigation");

function setMenuOpen(isOpen) {
  if (!menuToggle || !primaryNavigation) {
    return;
  }

  const isMobile = window.matchMedia("(max-width: 680px)").matches;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  primaryNavigation.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-is-open", isOpen);
  primaryNavigation.inert = isMobile && !isOpen;

  if (isMobile) {
    primaryNavigation.setAttribute("aria-hidden", String(!isOpen));
  } else {
    primaryNavigation.removeAttribute("aria-hidden");
  }
}

if (menuToggle && primaryNavigation) {
  setMenuOpen(false);

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) {
      setMenuOpen(false);
    } else {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(isOpen);
    }
  });
}

const currentYear = document.querySelector("[data-current-year]");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
