'use strict';

// Navigation remains usable when JavaScript is disabled.
const navigationLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const trackedSections = navigationLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const header = document.querySelector('.site-header');
let linkedSection = null;
let updateScheduled = false;

const updateNavigation = () => {
  updateScheduled = false;
  const headerBottom = header?.getBoundingClientRect().bottom || 0;
  const readingLine = Math.max(headerBottom,
    parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + 24;
  const atBottom = window.scrollY > 0 &&
    Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
  let current = linkedSection;

  if (!current) {
    for (const section of trackedSections) {
      if (section.getBoundingClientRect().top <= readingLine) current = section;
    }
    if (atBottom) current = trackedSections[trackedSections.length - 1];
  }

  for (const link of navigationLinks) {
    if (current && link.getAttribute('href') === `#${current.id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
};

const scheduleUpdate = () => {
  if (!updateScheduled) {
    updateScheduled = true;
    requestAnimationFrame(updateNavigation);
  }
};

// Short pages can give two anchors the same final scroll position.
// Honor the requested anchor until the visitor starts scrolling manually.
const selectAnchor = hash => {
  linkedSection = trackedSections.find(section => `#${section.id}` === hash) || null;
  scheduleUpdate();
};
const followScroll = () => {
  linkedSection = null;
  scheduleUpdate();
};

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    if (!event.defaultPrevented && event.button === 0 &&
        !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      selectAnchor(link.getAttribute('href'));
    }
  });
});
window.addEventListener('hashchange', () => selectAnchor(window.location.hash));
window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('wheel', followScroll, { passive: true });
window.addEventListener('touchmove', followScroll, { passive: true });
window.addEventListener('pointerdown', followScroll, { passive: true });
window.addEventListener('keydown', event => {
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
    followScroll();
  }
});
window.addEventListener('resize', followScroll);
window.addEventListener('load', scheduleUpdate);
document.fonts?.ready.then(scheduleUpdate);
selectAnchor(window.location.hash);
