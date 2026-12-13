
document.addEventListener("DOMContentLoaded", () => {

    const heroElements = document.querySelectorAll(
        ".eyebrow, .hero-title-wrapper h1, .hero-side-note, .hero-bottom"
    );

    heroElements.forEach((element, index) => {

        element.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(25px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 900,
                delay: index * 180,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                fill: "forwards"
            }
        );

    });

});

/* ==============================
   STEP 06: PROJECT REVEALS
============================== */

const projectCards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

projectCards.forEach((card) => {
  observer.observe(card);
});


/* ==============================
   STEP 06: SMOOTH NAVIGATION
============================== */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

/* CUSTOM CURSOR MOVEMENT */

const cursor = document.querySelector(".custom-cursor");

if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

  document.addEventListener("mousemove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll("a, button, .project-card").forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
    });

    element.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
    });
  });
}


/* INTERACTIVE RESEARCH FILTER */

const filterButtons = document.querySelectorAll(".lab-directory-item");
const researchEntries = document.querySelectorAll(".research-entry");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {

    const selectedFilter = button.dataset.filter;

    // Update active button
    filterButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    // Filter research entries
    researchEntries.forEach((entry) => {
      const category = entry.dataset.category;

      if (
        selectedFilter === "all" ||
        category === selectedFilter
      ) {
        entry.classList.remove("hidden");
      } else {
        entry.classList.add("hidden");
      }
    });

  });
});

/* ==============================
   STEP 10: SKILLS INTERACTION
============================== */

const arsenalTabs = document.querySelectorAll(".arsenal-tab");
const skillPanels = document.querySelectorAll(".skill-panel");
const skillTitle = document.querySelector("#skill-category-title");

const skillTitles = {
  electronics: "ELECTRONICS & HARDWARE",
  programming: "PROGRAMMING LANGUAGES",
  software: "ENGINEERING TOOLS",
  intelligence: "AI & INTELLIGENT SYSTEMS",
  research: "RESEARCH & CREATIVE DISCIPLINES"
};

arsenalTabs.forEach((tab) => {

  tab.addEventListener("click", () => {

    const selectedSkill = tab.dataset.skill;

    // Update active tab
    arsenalTabs.forEach((item) => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

    // Display matching panel
    skillPanels.forEach((panel) => {

      panel.classList.remove("active");

      if (panel.dataset.panel === selectedSkill) {
        panel.classList.add("active");
      }

    });

    // Update heading
    skillTitle.textContent = skillTitles[selectedSkill];

  });

});

/* SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(
    ".projects-section, .about-section, .research-section, .experience-section, .skills-section, .journal-section, .contact-section, .project-card, .journal-card, .research-entry, .timeline-item"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
});

/* ACTIVE NAVIGATION */

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.id;

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`
          );
        });
      }
    });
  }, {
    rootMargin: "-30% 0px -60% 0px"
  });

  sections.forEach(section => navObserver.observe(section));
});

/* BACK TO TOP */

document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.querySelector("#backToTop");

  if (!backToTop) return;

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 500);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

/* MOBILE MENU */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector("#menuToggle");
  const navLinks = document.querySelector(".nav-links");

  if (!menuToggle || !navLinks) return;

  function closeMenu() {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("menu-open");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
});
