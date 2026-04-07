//Toggle theme

const toggles = document.querySelectorAll("#toggleTheme");
const moon = document.querySelector(".moon");

//Get theme of last active
if (localStorage.getItem("theme") === "dark-theme") {
  document.body.classList.add("dark-theme");
  const current = document.querySelector("#toggleTheme.active");
  current.classList.remove("active");
  moon.classList.add("active");
}

toggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const current = document.querySelector("#toggleTheme.active");
    current.classList.remove("active");
    toggle.classList.add("active");

    if (document.body.classList.contains("dark-theme")) {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark-theme");
    }
  });
});

const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".card").length;

let index = 0;
let interval;

// Auto play function
function startSlider() {
  interval = setInterval(() => {
    index++;
    if (index >= totalSlides) {
      index = 0;
    }
    updateSlide();
  }, 3000); // 3 seconds
}

// Update slide position
function updateSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
}

// Pause on hover
const slider = document.getElementById("slider");

slider.addEventListener("mouseenter", () => {
  clearInterval(interval);
});

slider.addEventListener("mouseleave", () => {
  startSlider();
});

// Start slider on load
startSlider();
