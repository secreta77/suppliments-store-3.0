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

// mobile filter & sort panel (shop page)
document.addEventListener('DOMContentLoaded', function () {
  const openButton = document.getElementById('filter-sort-toggle');
  const panel = document.getElementById('filter-sort-panel');

  if (!openButton || !panel) return;

  const closeButton = document.getElementById('filter-sort-close');
  const applyButton = document.getElementById('filter-sort-apply');
  const clearButton = document.getElementById('filter-sort-clear');

  function closePanel() {
    panel.classList.remove('open');
  }

  openButton.addEventListener('click', function () {
    panel.classList.add('open');
  });

  closeButton.addEventListener('click', closePanel);
  applyButton.addEventListener('click', closePanel);

  clearButton.addEventListener('click', function () {
    panel.querySelectorAll('input[type="radio"]').forEach(function (radio, index) {
      radio.checked = index === 0;
    });
  });
});

// FAQ accordion
document.addEventListener('DOMContentLoaded', function () {
  const accordionItems = document.querySelectorAll('.custom-accordion .accordion-item');

  if (!accordionItems.length) return;

  accordionItems.forEach(function (item) {
    const trigger = item.querySelector('.accordion-trigger');

    trigger.addEventListener('click', function () {
      item.classList.toggle('open');
    });
  });
});

// best sellers slider (product page)
document.addEventListener('DOMContentLoaded', function () {
  const track = document.getElementById('bestseller-track');
  const prevButton = document.getElementById('bestseller-prev');
  const nextButton = document.getElementById('bestseller-next');

  if (!track || !prevButton || !nextButton) return;

  // უსასრულო ეფექტისთვის ბარათების ასლები ბოლოში ემატება:
  // ბოლო პროდუქტის შემდეგ ისევ პირველი ჩანს და წრე არ წყდება
  const originalCards = Array.from(track.children);

  originalCards.forEach(function (card) {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  function scrollStep() {
    const card = track.querySelector('.bs-card');
    return card ? card.getBoundingClientRect().width + 25 : 325;
  }

  // ერთი სრული კომპლექტის სიგანე (5 ბარათი + შუალედები)
  function setWidth() {
    return (
      track.children[originalCards.length].offsetLeft -
      track.children[0].offsetLeft
    );
  }

  nextButton.addEventListener('click', function () {
    // ასლების ზონაში რომ შევედით, უხილავად ვბრუნდებით საწყის კომპლექტზე
    if (track.scrollLeft >= setWidth()) {
      track.scrollTo({
        left: track.scrollLeft - setWidth(),
        behavior: 'instant',
      });
    }
    track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
  });

  prevButton.addEventListener('click', function () {
    // თავშია — უხილავად გადავდივართ ასლების კომპლექტზე და უკან ვსქროლავთ
    if (track.scrollLeft < scrollStep()) {
      track.scrollTo({
        left: track.scrollLeft + setWidth(),
        behavior: 'instant',
      });
    }
    track.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
  });
});