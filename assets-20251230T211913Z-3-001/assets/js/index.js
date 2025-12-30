// ^ Write your JavaScript code here
//toggles Dark/Light mode
let toggleBtn = document.getElementById("theme-toggle-button");
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.classList.add("dark");
  toggleBtn.setAttribute("aria-pressed", "true");
} else {
  document.documentElement.classList.remove("dark");
  toggleBtn.setAttribute("aria-pressed", "false");
}
toggleBtn.addEventListener("click", () => {
  let isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  toggleBtn.setAttribute("aria-pressed", isDark);
});

// Active link in Navbar
let navLinks = document.querySelectorAll(".nav-links a");
let sections = Array.from(navLinks)
  .map((link) => {
    let id = link.getAttribute("href");
    if (id && id.startsWith("#")) {
      return document.querySelector(id);
    }
    return null;
  })
  .filter((section) => section !== null);
const navHeight = document.querySelector("nav")?.offsetHeight || 0;
window.addEventListener("scroll", () => {
  let currentSectionId = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - navHeight;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      currentSectionId = section.id;
    }
  });
  navLinks.forEach((link) => {
    const linkTarget = link.getAttribute("href").replace("#", "");
    if (linkTarget === currentSectionId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

//Scroll to Top Button
let scrollBtn = document.getElementById("scroll-to-top");
let firstSection = document.getElementById("hero-section");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");
  }
});
scrollBtn.addEventListener("click", () => {
  firstSection.scrollIntoView({
    behavior: "smooth",
  });
});

//Settings Sidebar
let settingsSidebar = document.getElementById("settings-sidebar");
let closeSettingsBtn = document.getElementById("close-settings");
let toggleSettingsBtn = document.getElementById("settings-toggle");
if (settingsSidebar && closeSettingsBtn && toggleSettingsBtn) {
  toggleSettingsBtn.addEventListener("click", () => {
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("translate-x-0");
    settingsSidebar.setAttribute("aria-hidden", "false");
    toggleSettingsBtn.setAttribute("aria-expanded", "true");
  });
  closeSettingsBtn.addEventListener("click", () => {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.classList.remove("translate-x-0");
    settingsSidebar.setAttribute("aria-hidden", "true");
    toggleSettingsBtn.setAttribute("aria-expanded", "false");
  });
}

//font-option
let fontButtons = document.querySelectorAll(".font-option");
let body = document.body;
fontButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let selectedFont = btn.dataset.font;
    body.classList.remove("font-tajawal", "font-cairo", "font-alexandria");
    body.classList.add(`font-${selectedFont}`);
    fontButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-checked", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-checked", "true");
  });
});

//color option
let colorsGrid = document.getElementById("theme-colors-grid");
let themeColors = [
  { title: "Purple Blue", primary: "#6366f1", secondary: "#8b5cf6" },
  { title: "Pink Orange", primary: "#ec4899", secondary: "#f97316" },
  { title: "Green Emerald", primary: "#10b981", secondary: "#059669" },
  { title: "Blue Cyan", primary: "#3b82f6", secondary: "#06b6d4" },
  { title: "Red Rose", primary: "#ef4444", secondary: "#f43f5e" },
  { title: "Amber Orange", primary: "#f59e0b", secondary: "#ea580c" },
];
themeColors.forEach((color) => {
  let btn = document.createElement("button");
  btn.className =
    "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 " +
    "border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
  btn.title = color.title;
  btn.dataset.primary = color.primary;
  btn.dataset.secondary = color.secondary;
  btn.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary})`;
  btn.addEventListener("click", () => {
    applyTheme(color.primary, color.secondary);
    setActiveButton(btn);
  });
  colorsGrid.appendChild(btn);
});
function applyTheme(primary, secondary) {
  document.documentElement.style.setProperty("--color-primary", primary);
  document.documentElement.style.setProperty("--color-secondary", secondary);
  localStorage.setItem("theme-color", JSON.stringify({ primary, secondary }));
}
function setActiveButton(activeBtn) {
  document.querySelectorAll("#theme-colors-grid button").forEach((btn) => {
    btn.classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900"
    );
  });
  activeBtn.classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900"
  );
}
let savedColor = localStorage.getItem("theme-color");
if (savedColor) {
  let { primary, secondary } = JSON.parse(savedColor);
  applyTheme(primary, secondary);
  document.querySelectorAll("#theme-colors-grid button").forEach((btn) => {
    if (
      btn.dataset.primary === primary &&
      btn.dataset.secondary === secondary
    ) {
      setActiveButton(btn);
    }
  });
}

// Reset Button
document.getElementById("reset-settings").addEventListener("click", () => {
  localStorage.removeItem("theme-color");
  localStorage.removeItem("theme-font");
  location.reload();
});

// Nav and Tabs 
let filterButtons = document.querySelectorAll(".portfolio-filter");
let items = document.querySelectorAll(".portfolio-item");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    let filter = button.dataset.filter;
    filterButtons.forEach(btn => {
      btn.classList.remove(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
      );
      btn.classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700"
      );
    });
    button.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700"
    );
    button.classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "shadow-lg",
      "shadow-primary/50",
    );
    items.forEach(item => {
      if (filter === "all" || item.dataset.category === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Testimonials Carousel
let carousel = document.getElementById('testimonials-carousel');
let nextBtn = document.getElementById('next-testimonial');
let prevBtn = document.getElementById('prev-testimonial');
let indicators = document.querySelectorAll('.carousel-indicator'); 
let cards = document.querySelectorAll('.testimonial-card');                                                                                                 var currentIndex = 0;
let totalCards = cards.length;
function getVisibleCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2; 
    return 1;                               
}
function updateCarousel() {
    let visible = getVisibleCount();
    let maxIndex = totalCards - visible;
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;
    let movePercentage = currentIndex * (100 / visible);
    carousel.style.transform = 'translateX(' + movePercentage + '%)';
    updateIndicators();
}
function updateIndicators() {
    for (var i = 0; i < indicators.length; i++) {
        let dot = indicators[i];
        let dotIndex = parseInt(dot.getAttribute('data-index'));
        dot.style.transform = 'scale(1)'; 
        dot.style.opacity = '0.5';
        dot.style.transition = 'all 0.3s ease'; 
        dot.classList.remove('bg-accent');
        dot.classList.add('bg-slate-400', 'dark:bg-slate-600');
        dot.setAttribute('aria-selected', 'false');
        if (dotIndex === currentIndex || (currentIndex >= 3 && dotIndex === 3)) {
            dot.style.transform = 'scale(1.4)'; 
            dot.style.opacity = '1';
            dot.classList.remove('bg-slate-400', 'dark:bg-slate-600');
            dot.classList.add('bg-accent');
            dot.setAttribute('aria-selected', 'true');
        }
    }
}
nextBtn.onclick = function() {
    let visible = getVisibleCount();
    if (currentIndex < totalCards - visible) {
        currentIndex++;
    } else {
        currentIndex = 0; 
    }
    updateCarousel();
};
prevBtn.onclick = function() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        let visible = getVisibleCount();
        currentIndex = totalCards - visible; 
    }
    updateCarousel();
};
for (var i = 0; i < indicators.length; i++) {
    indicators[i].onclick = function() {
        let dotIndex = parseInt(this.getAttribute('data-index'));
        currentIndex = dotIndex;
        updateCarousel();
    };
}
window.addEventListener('resize', function() {
    updateCarousel();
});
updateCarousel();