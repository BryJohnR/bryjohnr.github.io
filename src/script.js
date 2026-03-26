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
