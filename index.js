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

// sort dropdown (shop page)
document.addEventListener('DOMContentLoaded', function () {
  const sortToggle = document.getElementById('sort-toggle');
  const sortMenu = document.getElementById('sort-menu');
  const sortLabel = document.getElementById('sort-label');

  if (!sortToggle || !sortMenu) return;

  function closeSortMenu() {
    sortMenu.classList.remove('open');
    sortToggle.classList.remove('open');
    sortToggle.setAttribute('aria-expanded', 'false');
  }

  function toggleSortMenu() {
    const isOpen = sortMenu.classList.toggle('open');
    sortToggle.classList.toggle('open', isOpen);
    sortToggle.setAttribute('aria-expanded', String(isOpen));
  }

  sortToggle.addEventListener('click', function (event) {
    event.stopPropagation();
    toggleSortMenu();
  });

  sortMenu.querySelectorAll('a').forEach(function (option) {
    option.addEventListener('click', function () {
      if (sortLabel) {
        sortLabel.textContent = option.textContent;
      }
      sortMenu.querySelectorAll('a').forEach(function (a) {
        a.classList.remove('active');
      });
      option.classList.add('active');
    });
  });

  document.addEventListener('click', function (event) {
    const clickedInside =
      sortMenu.contains(event.target) || sortToggle.contains(event.target);

    if (sortMenu.classList.contains('open') && !clickedInside) {
      closeSortMenu();
    }
  });
});