const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
}

// Update icon
function updateThemeIcon() {
  if (document.body.classList.contains("light")) {
    themeIcon.className = "fa-solid fa-moon";
  } else {
    themeIcon.className = "fa-solid fa-sun";
  }
}

updateThemeIcon();

// Toggle theme
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const currentTheme = document.body.classList.contains("light")
    ? "light"
    : "dark";

  localStorage.setItem("theme", currentTheme);
  updateThemeIcon();
});


// Hamburger menu
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const menuIcon = menuToggle.querySelector("i");

// Open and close menu
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

  menuIcon.className = isOpen
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
});

// Close menu after clicking a navigation link
mainNav.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    menuIcon.className = "fa-solid fa-bars";
  });
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
  const clickedInsideMenu = mainNav.contains(event.target);
  const clickedMenuButton = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedMenuButton) {
    mainNav.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    menuIcon.className = "fa-solid fa-bars";
  }
});
