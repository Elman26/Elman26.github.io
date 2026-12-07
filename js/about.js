const chapterSections = Array.from(document.querySelectorAll("[data-chapter]"));
const chapterLinks = Array.from(document.querySelectorAll(".chapter-nav a"));
const chapterFill = document.querySelector(".chapter-progress__fill");
const currentChapterLabel = document.querySelector("[data-current-chapter]");

function updateCurrentChapter(section) {
  const chapterNumber = section.dataset.chapter;
  const chapterIndex = chapterSections.indexOf(section) + 1;

  chapterLinks.forEach((link) => {
    if (link.hash === `#${section.id}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (chapterFill) {
    chapterFill.style.width = `${(chapterIndex / chapterSections.length) * 100}%`;
  }

  if (currentChapterLabel && chapterNumber) {
    currentChapterLabel.textContent = chapterNumber;
  }
}

if ("IntersectionObserver" in window) {
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateCurrentChapter(entry.target);
        }
      });
    },
    {
      rootMargin: "-30% 0px -55% 0px",
      threshold: 0
    }
  );

  chapterSections.forEach((section) => chapterObserver.observe(section));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".chapter-education").forEach((section) => {
    revealObserver.observe(section);
  });
} else {
  chapterSections.forEach((section) => section.classList.add("is-visible"));
}
