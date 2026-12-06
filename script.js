const root = document.documentElement;
const modeToggle = document.getElementById('modeToggle');
const modeIcon = modeToggle.querySelector('.mode-icon');
const modeLabel = modeToggle.querySelector('.mode-label');
const themes = ['red', 'blue', 'pink', 'purple', 'yellow', 'orange', 'green'];

function setMode(mode) {
  root.dataset.mode = mode;
  const light = mode === 'light';
  modeIcon.textContent = light ? '☾' : '☼';
  modeLabel.textContent = light ? 'Dark mode' : 'Light mode';
  modeToggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} mode`);
  localStorage.setItem('soft-exe-mode', mode);
}

function setTheme(theme) {
  root.dataset.theme = theme;
  document.querySelectorAll('.swatch').forEach((button) => {
    const selected = button.dataset.theme === theme;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  localStorage.setItem('soft-exe-theme', theme);
}

const savedMode = localStorage.getItem('soft-exe-mode');
const savedTheme = localStorage.getItem('soft-exe-theme');
setMode(savedMode === 'light' ? 'light' : 'dark');
setTheme(themes.includes(savedTheme) ? savedTheme : 'purple');

modeToggle.addEventListener('click', () => {
  setMode(root.dataset.mode === 'light' ? 'dark' : 'light');
});

const musicToggle = document.getElementById('music-widget-toggle');
const spotifyWidget = document.getElementById('spotify-widget');
const musicClose = document.getElementById('spotify-widget-close');

function setMusicWidgetOpen(open) {
  musicToggle.setAttribute('aria-expanded', String(open));
  spotifyWidget.hidden = !open;
}

musicToggle.addEventListener('click', () => {
  setMusicWidgetOpen(musicToggle.getAttribute('aria-expanded') !== 'true');
});

musicClose.addEventListener('click', () => setMusicWidgetOpen(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !spotifyWidget.hidden) setMusicWidgetOpen(false);
});

const themePickerToggle = document.getElementById('themePickerToggle');
const themePicker = document.getElementById('themePicker');
const themePickerWrap = document.querySelector('.theme-picker-wrap');

function setThemePickerOpen(open) {
  themePickerToggle.setAttribute('aria-expanded', String(open));
  themePicker.hidden = !open;
}

themePickerToggle.addEventListener('click', () => {
  setThemePickerOpen(themePickerToggle.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('click', (event) => {
  if (!themePickerWrap.contains(event.target)) setThemePickerOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setThemePickerOpen(false);
});

document.querySelectorAll('.swatch').forEach((button) => {
  button.addEventListener('click', () => {
    setTheme(button.dataset.theme);
    setThemePickerOpen(false);
  });
});

document.querySelectorAll('.reveal-button').forEach((button) => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isExpanded));
    panel.hidden = isExpanded;
    const label = button.querySelector('span');
    if (button.classList.contains('primary-button')) {
      button.firstChild.textContent = isExpanded ? 'Read my reflection ' : 'Hide my reflection ';
    } else {
      button.firstChild.textContent = isExpanded ? 'Open this chapter ' : 'Close this chapter ';
    }
    if (label) label.textContent = button.classList.contains('primary-button') ? '↘' : '＋';
  });
});

const commentForm = document.getElementById('commentForm');
const commentText = document.getElementById('commentText');
const commentList = document.getElementById('commentList');
const commentsKey = 'soft-exe-comments';

function renderComments() {
  let comments = [];
  try {
    comments = JSON.parse(localStorage.getItem(commentsKey) || '[]');
    if (!Array.isArray(comments)) comments = [];
  } catch {
    comments = [];
  }

  commentList.replaceChildren();
  comments.forEach((comment) => {
    const entry = document.createElement('article');
    entry.className = 'comment-entry';
    const text = document.createElement('div');
    text.textContent = comment.text;
    const date = document.createElement('time');
    date.dateTime = comment.date;
    date.textContent = new Date(comment.date).toLocaleDateString();
    entry.append(text, date);
    commentList.append(entry);
  });
}

commentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = commentText.value.trim();
  if (!text) return;

  let comments = [];
  try {
    comments = JSON.parse(localStorage.getItem(commentsKey) || '[]');
    if (!Array.isArray(comments)) comments = [];
  } catch {
    comments = [];
  }
  comments.unshift({ text, date: new Date().toISOString() });
  try {
    localStorage.setItem(commentsKey, JSON.stringify(comments.slice(0, 100)));
  } catch {
    // The comment still appears for this page view if storage is unavailable.
  }
  commentForm.reset();
  renderComments();
});

renderComments();


const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.page-section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((section) => observer.observe(section));
