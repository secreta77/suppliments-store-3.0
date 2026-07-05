// mobile burger menu toggle
document.addEventListener('DOMContentLoaded', function () {
  const burgerButton = document.getElementById('burger-button');
  const mainNav = document.querySelector('.main-nav');

  if (!burgerButton || !mainNav) return;

  function closeMenu() {
    mainNav.classList.remove('active');
    burgerButton.classList.remove('is-open');
  }

  function toggleMenu() {
    const isOpen = mainNav.classList.toggle('active');
    burgerButton.classList.toggle('is-open', isOpen);
  }

  burgerButton.addEventListener('click', function (event) {
    event.stopPropagation();
    toggleMenu();
  });

  // menu-ს ბმულზე დაკლიკებისას თავისით დაიხუროს
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // გარეთ დაკლიკებისას დაიხუროს
  document.addEventListener('click', function (event) {
    const clickedInsideNav = mainNav.contains(event.target);
    const clickedBurger = burgerButton.contains(event.target);

    if (mainNav.classList.contains('active') && !clickedInsideNav && !clickedBurger) {
      closeMenu();
    }
  });
});

// testimonial slider
document.addEventListener('DOMContentLoaded', function () {
  const track = document.getElementById('testimonial-track');
  const dots = document.querySelectorAll('.slider-dot');

  if (!track) return;

  const totalSlides = track.children.length;
  let currentIndex = 0;
  let autoplayTimer;

  function goToSlide(index) {
    currentIndex = (index + totalSlides) % totalSlides;
    track.style.transform = 'translateX(-' + currentIndex * 100 + '%)';

    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function startAutoplay() {
    autoplayTimer = setInterval(function () {
      goToSlide(currentIndex + 1);
    }, 5000);
  }

  function restartAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goToSlide(Number(dot.dataset.index));
      restartAutoplay();
    });
  });

  startAutoplay();
});