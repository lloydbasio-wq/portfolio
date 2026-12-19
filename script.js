const THEMES = ["dark", "light", "khaki", "milky"];
const DEFAULT_THEME = "dark";

// ----- Theme switcher -----
function setTheme(theme) {
  if (!THEMES.includes(theme)) theme = DEFAULT_THEME;
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (e) {
    // Storage may be blocked; the theme still applies for this visit.
  }
  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.setTheme === theme));
  });
}

document.querySelectorAll("[data-set-theme]").forEach((btn) => {
  btn.addEventListener("click", () => setTheme(btn.dataset.setTheme));
});

let savedTheme = DEFAULT_THEME;
try {
  savedTheme = localStorage.getItem("portfolio-theme") || DEFAULT_THEME;
} catch (e) {
  savedTheme = DEFAULT_THEME;
}
setTheme(savedTheme);

// ----- Footer year -----
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ----- Typing effect (home page) -----
const typedEl = document.querySelector("[data-typed]");
if (typedEl) {
  const words = [
    "Web developer in training",
    "Database designer",
    "Vibe coder",
    "Gamer and problem solver",
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const word = words[wordIndex];
    typedEl.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex < word.length) {
      charIndex++;
      setTimeout(type, 70);
    } else if (deleting && charIndex > 0) {
      charIndex--;
      setTimeout(type, 35);
    } else {
      deleting = !deleting;
      if (!deleting) wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, deleting ? 1400 : 300);
    }
  }
  type();
}

// ----- Desktop-only effects: cursor glow and ID card tilt -----
if (window.matchMedia("(pointer: fine)").matches) {
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);
  window.addEventListener("mousemove", (e) => {
    glow.style.transform = `translate(${e.clientX - 190}px, ${e.clientY - 190}px)`;
  }, { passive: true });

  const stage = document.getElementById("idStage");
  const card = document.getElementById("idCard");
  if (stage && card) {
    stage.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${(-y * 16).toFixed(2)}deg`);
    });
    stage.addEventListener("mouseleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  }
}

// ----- Reveal on scroll -----
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// ----- Project filter tabs (projects page) -----
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      const show = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !show);
    });
  });
});

// ----- Contact form (opens the visitor's email app) -----
// EDIT: replace with your own email address
const CONTACT_EMAIL = "your.email@example.com";
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    contactForm.reset();
  });
}

// ----- Scroll progress bar -----
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
}, { passive: true });

// ----- Desktop extras: card spotlight and magnetic buttons -----
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll(".btn-primary").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.25}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}