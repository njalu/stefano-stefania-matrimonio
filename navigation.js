const navToggle = document.querySelector('.nav-toggle');
const navigation = navToggle.closest('nav');
const rsvpLink = navigation.querySelector('.button-small');
const mobileNav = window.matchMedia('(max-width: 680px)');

function closeNavigation() {
  navToggle.setAttribute('aria-expanded', 'false');
}

function updateNavigationLayout() {
  closeNavigation();
  if (mobileNav.matches) {
    navToggle.before(rsvpLink);
  } else {
    navigation.append(rsvpLink);
  }
}

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
});

document.addEventListener('click', (event) => {
  if (!navToggle.contains(event.target)) closeNavigation();
});

navigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    closeNavigation();
    navToggle.focus();
  }
});

mobileNav.addEventListener('change', updateNavigationLayout);
updateNavigationLayout();
navToggle.hidden = false;
