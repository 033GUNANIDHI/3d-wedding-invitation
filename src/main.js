import './styles.css';
import { INVITATION_CONFIG } from './config.js';
import { WeddingScene } from './scene.js';
import { WeddingAudio } from './audio.js';

function populateContent() {
  const c = INVITATION_CONFIG;
  document.title = `${c.groomName} & ${c.brideName} — 3D Royal Wedding Invitation`;
  document.getElementById('loader-tamil').textContent = c.tamilTitle;
  document.getElementById('loader-names').textContent = `${c.groomName} & ${c.brideName}`;
  document.getElementById('hud-monogram').textContent = c.monogram;

  document.getElementById('hero-tamil').textContent = c.tamilTitle;
  document.getElementById('hero-subtitle').textContent = c.subtitle;
  document.getElementById('hero-groom').textContent = c.groomName;
  document.getElementById('hero-bride').textContent = c.brideName;
  document.getElementById('hero-date').textContent = c.weddingDate;

  document.getElementById('blessing-tamil').textContent = c.blessingTamil;
  document.getElementById('blessing-quote').textContent = c.blessingQuote;
  document.getElementById('groom-heading').textContent = `${c.groomName} (${c.groomTamil})`;
  document.getElementById('groom-parents').textContent = c.groomParents;
  document.getElementById('bride-heading').textContent = `${c.brideName} (${c.brideTamil})`;
  document.getElementById('bride-parents').textContent = c.brideParents;

  document.getElementById('muhurtham-date').textContent = c.weddingDate;
  document.getElementById('muhurtham-time').textContent = c.muhurthamTime;
  document.getElementById('reception-summary').textContent = `${c.receptionTime}`;

  const eventsList = document.getElementById('events-list');
  eventsList.innerHTML = '';
  c.events.forEach((ev) => {
    const el = document.createElement('div');
    el.className = 'event-item';
    el.innerHTML = `
      <div class="event-head">
        <strong>${ev.name}</strong>
        <span class="event-tamil">${ev.tamil}</span>
      </div>
      <div class="event-meta">${ev.date} • ${ev.time}</div>
      <div class="event-meta">${ev.place}</div>
    `;
    eventsList.appendChild(el);
  });

  document.getElementById('venue-name').textContent = c.venueName;
  document.getElementById('venue-address').textContent = c.venueAddress;
  document.getElementById('venue-note').textContent = c.venueNote;
  document.getElementById('venue-map-link').href = c.mapUrl;

  // Build chapter navigation rail dots
  const rail = document.getElementById('chapter-rail');
  rail.innerHTML = '';
  c.chapters.forEach((ch, idx) => {
    const dot = document.createElement('button');
    dot.className = 'chapter-dot' + (idx === 0 ? ' active' : '');
    dot.dataset.label = ch.label;
    dot.dataset.stop = String(ch.stop);
    dot.setAttribute('aria-label', `Jump to ${ch.label}`);
    dot.addEventListener('click', () => {
      stopAutoTour();
      scrollToProgress(ch.stop);
    });
    rail.appendChild(dot);
  });
}

function getMaxScroll() {
  return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}

function scrollToProgress(progress, instant = false) {
  const y = Math.max(0, Math.min(1, progress)) * getMaxScroll();
  window.scrollTo({ top: y, behavior: instant ? 'auto' : 'smooth' });
}

populateContent();

const container = document.getElementById('webgl-container');
const scene = new WeddingScene(container);
const audio = new WeddingAudio();

const progressBar = document.getElementById('progress-bar');
const chapterCaption = document.getElementById('chapter-caption');
const chapterDots = Array.from(document.querySelectorAll('.chapter-dot'));
const storyCards = Array.from(document.querySelectorAll('.story-card'));

let activeChapterIdx = 0;
let autoTourActive = false;
let autoTourProgress = 0;

function stopAutoTour() {
  if (!autoTourActive) return;
  autoTourActive = false;
  document.getElementById('auto-tour-btn').classList.remove('active');
  document.getElementById('auto-tour-icon').textContent = '▶';
  document.getElementById('auto-tour-label').textContent = 'Auto Tour';
}

function toggleAutoTour() {
  autoTourActive = !autoTourActive;
  const btn = document.getElementById('auto-tour-btn');
  btn.classList.toggle('active', autoTourActive);
  document.getElementById('auto-tour-icon').textContent = autoTourActive ? '❚❚' : '▶';
  document.getElementById('auto-tour-label').textContent = autoTourActive ? 'Pause' : 'Auto Tour';

  if (autoTourActive) {
    const current = window.scrollY / getMaxScroll();
    autoTourProgress = current >= 0.98 ? 0 : current;
  }
}

// Cancel auto-tour gracefully when user manually scrolls
['wheel', 'touchstart'].forEach((evt) => {
  window.addEventListener(evt, () => stopAutoTour(), { passive: true });
});

window.addEventListener(
  'scroll',
  () => {
    const p = Math.max(0, Math.min(1, window.scrollY / getMaxScroll()));
    scene.setScrollProgress(p);
  },
  { passive: true }
);

// Subtle pointer parallax
window.addEventListener('pointermove', (e) => {
  const nx = (e.clientX / window.innerWidth) * 2 - 1;
  const ny = -((e.clientY / window.innerHeight) * 2 - 1);
  scene.setPointer(nx, ny);
});

// Controls
document.getElementById('brand-btn').addEventListener('click', () => {
  stopAutoTour();
  scrollToProgress(0);
});

document.getElementById('replay-btn').addEventListener('click', () => {
  stopAutoTour();
  scrollToProgress(0);
});

document.getElementById('auto-tour-btn').addEventListener('click', toggleAutoTour);

document.getElementById('sound-btn').addEventListener('click', async (e) => {
  const enabled = await audio.toggle();
  e.currentTarget.setAttribute('aria-pressed', String(enabled));
  document.getElementById('sound-icon').textContent = enabled ? '♫' : '♪';
});

// RSVP Modal handling
const rsvpModal = document.getElementById('rsvp-modal');
const rsvpForm = document.getElementById('rsvp-form');
const rsvpSuccess = document.getElementById('rsvp-success');

function openModal() {
  stopAutoTour();
  rsvpModal.hidden = false;
  rsvpForm.hidden = false;
  rsvpSuccess.hidden = true;
}

function closeModal() {
  rsvpModal.hidden = true;
}

document.getElementById('open-rsvp-btn').addEventListener('click', openModal);
document.getElementById('close-rsvp-btn').addEventListener('click', closeModal);
document.getElementById('rsvp-done-btn').addEventListener('click', closeModal);
rsvpModal.addEventListener('click', (e) => {
  if (e.target === rsvpModal) closeModal();
});

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('rsvp-name').value.trim() || 'Dear Guest';
  const status = document.getElementById('rsvp-status').value;
  const guests = document.getElementById('rsvp-guests').value || '1';

  const statusLine =
    status === 'yes'
      ? `We are thrilled to welcome you (${guests} guest${guests === '1' ? '' : 's'}), ${name}!`
      : status === 'maybe'
      ? `Thank you, ${name}! We look forward to hearing from you soon.`
      : `Thank you for your warm blessings from afar, ${name}!`;

  document.getElementById('rsvp-success-text').textContent = statusLine;
  rsvpForm.hidden = true;
  rsvpSuccess.hidden = false;

  scene.triggerCelebrationBurst();
  audio.playCelebration();
});

// Compute card visibility smoothly from scroll progress
function updateOverlays(progress) {
  progressBar.style.width = `${(progress * 100).toFixed(2)}%`;

  // Determine nearest chapter
  let nearest = 0;
  let minDist = Infinity;
  INVITATION_CONFIG.chapters.forEach((ch, idx) => {
    const d = Math.abs(progress - ch.stop);
    if (d < minDist) {
      minDist = d;
      nearest = idx;
    }
  });

  if (nearest !== activeChapterIdx) {
    activeChapterIdx = nearest;
    chapterDots.forEach((dot, idx) => dot.classList.toggle('active', idx === nearest));
    chapterCaption.textContent = INVITATION_CONFIG.chapters[nearest].label;
    // Gentle temple chime on entering key chapters
    const chimeNotes = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
    audio.playChime(chimeNotes[nearest] || 523.25, 0.14);
  }

  // Smooth fade + gentle float for each card
  const isMobile = window.innerWidth <= 768;
  storyCards.forEach((card) => {
    const start = parseFloat(card.dataset.start);
    const peak = parseFloat(card.dataset.peak);
    const end = parseFloat(card.dataset.end);

    let alpha = 0;
    let offset = 24;

    if (progress <= peak) {
      const span = Math.max(0.001, peak - start);
      const u = Math.max(0, Math.min(1, (progress - start) / span));
      alpha = peak === 0 ? 1 : u * u * (3 - 2 * u);
      offset = (1 - alpha) * 24;
    } else if (progress < end) {
      const span = Math.max(0.001, end - peak);
      const u = Math.max(0, Math.min(1, (progress - peak) / span));
      alpha = 1 - u * u * (3 - 2 * u);
      offset = -u * 20;
    }

    card.style.opacity = alpha.toFixed(3);
    card.classList.toggle('interactive', alpha > 0.35);

    if (card.classList.contains('hero-card') || card.classList.contains('finale-card')) {
      card.style.transform = `translate(-50%, ${offset.toFixed(1)}px)`;
    } else if (isMobile) {
      card.style.transform = `translate(-50%, ${offset.toFixed(1)}px)`;
    } else {
      card.style.transform = `translateY(calc(-50% + ${offset.toFixed(1)}px))`;
    }
  });
}

// Keep mobile viewport height synced when browser chrome shows/hides
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', () => scene.handleResize());
}

// Hide loading veil smoothly once first frame renders
let firstFrame = true;
const loader = document.getElementById('loader');

// Main RAF loop
let lastTime = performance.now();
let elapsed = 0;
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  elapsed += dt;

  if (autoTourActive) {
    autoTourProgress += dt * 0.042; // ~24 seconds smooth full palace tour
    if (autoTourProgress >= 1) {
      autoTourProgress = 1;
      stopAutoTour();
    }
    scrollToProgress(autoTourProgress, true);
    scene.setScrollProgress(autoTourProgress);
  }

  const smoothProgress = scene.update(dt, elapsed);
  updateOverlays(smoothProgress);

  if (firstFrame) {
    firstFrame = false;
    setTimeout(() => loader.classList.add('hidden'), 350);
  }
}

requestAnimationFrame(animate);
