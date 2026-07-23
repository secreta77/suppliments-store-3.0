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

// add to cart animation
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.add-to-cart').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('added')) return;
      btn.classList.add('added');
      setTimeout(function () {
        btn.classList.remove('added');
      }, 1650);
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