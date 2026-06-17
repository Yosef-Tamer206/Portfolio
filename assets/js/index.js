// ^ Write your JavaScript code here

// & Toggle Dark Mode
var themeToggle = document.getElementById("theme-toggle-button");
var dark = document.getElementById("dark");

themeToggle.addEventListener("click", function (e) {
  dark.classList.toggle("dark");
  e.stopPropagation();
});
// & end Toggle Dark Mode
// & setting toggle

var settingToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");

settingToggle.addEventListener("click", function (e) {
  e.stopPropagation();
  settingsSidebar.classList.toggle("translate-x-full");
});

closeSettings.addEventListener("click", function (e) {
  e.stopPropagation();
  settingsSidebar.classList.add("translate-x-full");
});

document.addEventListener("click", function (e) {
  settingsSidebar.classList.add("translate-x-full");
});
// & end setting toggle
// & The Rocket Button Logic

var scrollToTopBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", () => {
  if (scrollY >= document.querySelector("footer").offsetTop - 500) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
  } else {
    scrollToTopBtn.classList.add("opacity-0", "invisible");
  }
});
scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// & End The Rocket Button Logic
// & carousel
var allCards = document.querySelectorAll(".testimonial-card");
var carousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");

var currentIndex = 0;
var totalCards = allCards.length;
var cardsPerView = 3;

function updateCarousel() {
  var offset = currentIndex * (100 / cardsPerView);
  carousel.style.transform = `translateX(${offset}%)`;
  carousel.style.transition = "transform 0.5s ease-in-out";
}

nextBtn.addEventListener("click", function () {
  var maxIndex = totalCards - cardsPerView;

  if (currentIndex < maxIndex) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }

  updateCarousel();
});

prevBtn.addEventListener("click", function () {
  var maxIndex = totalCards - cardsPerView;

  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = maxIndex;
  }

  updateCarousel();
});

updateCarousel();

// & end carousel
// & filter
document.querySelectorAll('.portfolio-filter').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var filter = this.dataset.filter;
    document.querySelectorAll('.portfolio-item').forEach(function(item) {
      item.style.display = (filter === 'all' || item.dataset.category === filter) ? 'block' : 'none';
    });
    document.querySelectorAll('.portfolio-filter').forEach(function(b) { b.classList.remove('active'); });
    this.classList.add('active');
  });
});
// & end filter

var all=document.getElementById("all");
var web=document.getElementById("web");
web.addEventListener("click",function(){
 all.classList.remove("activee");
});