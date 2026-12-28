import './styles.css';
import { INVITATION_CONFIG } from './config.js';
import { WeddingScene } from './scene.js';
import { WeddingAudio } from './audio.js';

const STORAGE_WISHES_KEY = 'wedding_rsvp_wishes_v1';
const STORAGE_LANG_KEY = 'wedding_lang_v1';

const I18N = {
  en: {
    langToggle: 'தமிழ்',
    autoTour: 'Auto Tour',
    pause: 'Pause',
    sound: 'Sound',
    scrollCue: 'Scroll to enter the palace',
    cdDays: 'Days',
    cdHrs: 'Hrs',
    cdMin: 'Min',
    cdSec: 'Sec',
    cdToday: 'Today is the Wedding Day!',
    cdPast: 'Happily Married!',
    blessingTitle: 'Two Souls, One Journey',
    muhurthamKicker: 'The Sacred Moment',
    muhurthamTitle: 'Muhurtham',
    weddingDateLbl: 'Wedding Date',
    auspiciousTimeLbl: 'Auspicious Time',
    receptionLbl: 'Reception',
    addCalendar: '📅 Add to Calendar',
    eventsKicker: 'Schedule of Joy',
    eventsTitle: 'Celebrations',
    venueKicker: 'Where We Gather',
    viewMap: 'View Location Map ↗',
    call: '📞 Call',
    finaleTitle: 'Celebrate With Us',
    finaleBody: 'Your presence and blessings are the greatest gift on our special day.',
    openRsvp: 'RSVP & Send Blessings',
    wishesWall: 'Wishes Wall',
    shareInvite: '↗ Share Invite',
    whatsapp: '💬 WhatsApp',
    replay: '↺ Replay',
    rsvpKicker: 'Kind Confirmation',
    rsvpTitle: 'RSVP & Wishes',
    tabRsvp: 'RSVP',
    tabWishes: 'Wishes',
    labelName: 'Your Full Name',
    placeholderName: 'e.g., Arjun Kumar',
    labelStatus: 'Will you be attending?',
    statusYes: 'Joyfully Attending',
    statusMaybe: 'Will Confirm Soon',
    statusNo: 'Sending Blessings from Afar',
    labelGuests: 'Number of Guests',
    labelMessage: 'Blessings / Message for the Couple',
    placeholderMessage: (g, b) => `Wishing ${g} & ${b} a lifetime of joy...`,
    submitRsvp: 'Send RSVP ✨',
    successTitle: 'Thank You for Your Blessings!',
    viewWishesAfter: 'View Wishes Wall',
    returnBtn: 'Return',
    wishesHint: 'Saved locally on this device. Leave your blessing in the RSVP tab!',
    emptyWishes: 'Be the first to send blessings to the couple!',
    badgeYes: 'Attending',
    badgeMaybe: 'Confirming',
    badgeNo: 'Blessings',
    guestSingle: 'guest',
    guestPlural: 'guests',
    toastCalendar: 'Calendar invite (.ics) downloaded!',
    toastCopied: 'Invitation link copied!',
    toastShareFail: 'Copy the URL from the address bar to share.',
    toastLang: 'Language set to English'
  },
  ta: {
    langToggle: 'EN',
    autoTour: 'தானியங்கி',
    pause: 'நிறுத்து',
    sound: 'இசை',
    scrollCue: 'மாளிகைக்குள் நுழைய ஸ்க்ரோல் செய்க',
    cdDays: 'நாட்கள்',
    cdHrs: 'மணி',
    cdMin: 'நிமி',
    cdSec: 'வினா',
    cdToday: 'இன்று திருமண நன்னாள்!',
    cdPast: 'மகிழ்ச்சியான திருமண வாழ்க்கை!',
    blessingTitle: 'இரு உள்ளங்கள், ஒரு பயணம்',
    muhurthamKicker: 'புனித தருணம்',
    muhurthamTitle: 'முகூர்த்தம்',
    weddingDateLbl: 'திருமண தேதி',
    auspiciousTimeLbl: 'நல்ல நேரம்',
    receptionLbl: 'வரவேற்பு',
    addCalendar: '📅 காலண்டரில் சேர்க்க',
    eventsKicker: 'மகிழ்ச்சியான நிகழ்வுகள்',
    eventsTitle: 'விழா விவரங்கள்',
    venueKicker: 'நடைபெறும் இடம்',
    viewMap: 'இடத்தை வரைபடத்தில் காண்க ↗',
    call: '📞 அழைக்க',
    finaleTitle: 'எங்களுடன் கொண்டாடுங்கள்',
    finaleBody: 'எங்கள் சிறப்பு நாளில் உங்கள் வருகையும் ஆசீர்வாதமும் எங்களுக்கு மிகப்பெரிய பரிசு.',
    openRsvp: 'RSVP & வாழ்த்து அனுப்ப',
    wishesWall: 'வாழ்த்து சுவர்',
    shareInvite: '↗ பகிர்க',
    whatsapp: '💬 வாட்ஸ்அப்',
    replay: '↺ மீண்டும் பார்க்க',
    rsvpKicker: 'அன்பான உறுதிப்படுத்தல்',
    rsvpTitle: 'RSVP & வாழ்த்துகள்',
    tabRsvp: 'RSVP',
    tabWishes: 'வாழ்த்துகள்',
    labelName: 'உங்கள் முழு பெயர்',
    placeholderName: 'எ.கா., அர்ஜுன் குமார்',
    labelStatus: 'நீங்கள் கலந்து கொள்கிறீர்களா?',
    statusYes: 'மகிழ்ச்சியுடன் வருகிறோம்',
    statusMaybe: 'விரைவில் உறுதிப்படுத்துகிறோம்',
    statusNo: 'தூரத்திலிருந்து வாழ்த்துகிறோம்',
    labelGuests: 'விருந்தினர்கள் எண்ணிக்கை',
    labelMessage: 'மணமக்களுக்கான வாழ்த்து செய்தி',
    placeholderMessage: (g, b) => `${g} & ${b} இருவருக்கும் இனிய வாழ்த்துகள்...`,
    submitRsvp: 'வாழ்த்து அனுப்புக ✨',
    successTitle: 'உங்கள் வாழ்த்துகளுக்கு மிக்க நன்றி!',
    viewWishesAfter: 'வாழ்த்துகளைக் காண்க',
    returnBtn: 'திரும்புக',
    wishesHint: 'இந்த சாதனத்தில் சேமிக்கப்பட்டுள்ளது. RSVP பகுதியில் உங்கள் வாழ்த்தை சேர்க்கவும்!',
    emptyWishes: 'முதலில் மணமக்களை வாழ்த்துங்கள்!',
    badgeYes: 'வருகிறார்கள்',
    badgeMaybe: 'பின்னர் உறுதி',
    badgeNo: 'வாழ்த்துகள்',
    guestSingle: 'விருந்தினர்',
    guestPlural: 'விருந்தினர்கள்',
    toastCalendar: 'காலண்டர் அழைப்பு (.ics) பதிவிறக்கம் செய்யப்பட்டது!',
    toastCopied: 'அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது!',
    toastShareFail: 'முகவரி பட்டியில் இருந்து இணைப்பை நகலெடுக்கவும்.',
    toastLang: 'மொழி தமிழுக்கு மாற்றப்பட்டது'
  }
};

function readStoredLang() {
  try {
    const val = localStorage.getItem(STORAGE_LANG_KEY);
    return val === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

function writeStoredLang(lang) {
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_WISHES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // fallback to seed wishes
  }
  return [...(INVITATION_CONFIG.initialWishes || [])];
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(wishes.slice(0, 50)));
  } catch {
    // ignore storage errors
  }
}

let currentLang = readStoredLang();
let wishes = loadWishes();
let activeChapterIdx = 0;
let autoTourActive = false;
let autoTourProgress = 0;
let toastTimer = null;
let lastFocusedBeforeModal = null;

function t(key) {
  return I18N[currentLang][key] ?? I18N.en[key] ?? key;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function buildEventsList() {
  const c = INVITATION_CONFIG;
  const eventsList = document.getElementById('events-list');
  eventsList.innerHTML = '';
  c.events.forEach((ev) => {
    const el = document.createElement('div');
    el.className = 'event-item';

    const head = document.createElement('div');
    head.className = 'event-head';

    const title = document.createElement('strong');
    title.textContent = currentLang === 'ta' && ev.tamil ? ev.tamil : ev.name;

    const sub = document.createElement('span');
    sub.className = 'event-tamil';
    sub.textContent = currentLang === 'ta' ? ev.name : ev.tamil;

    head.append(title, sub);

    const meta1 = document.createElement('div');
    meta1.className = 'event-meta';
    const dateLabel = currentLang === 'ta' && ev.dateTamil ? ev.dateTamil : ev.date;
    meta1.textContent = `${dateLabel} • ${ev.time}`;

    const meta2 = document.createElement('div');
    meta2.className = 'event-meta';
    meta2.textContent = currentLang === 'ta' && ev.placeTamil ? ev.placeTamil : ev.place;

    el.append(head, meta1, meta2);
    eventsList.appendChild(el);
  });
}

function buildChapterRail() {
  const rail = document.getElementById('chapter-rail');
  rail.innerHTML = '';
  INVITATION_CONFIG.chapters.forEach((ch, idx) => {
    const label = currentLang === 'ta' && ch.labelTamil ? ch.labelTamil : ch.label;
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'chapter-dot' + (idx === activeChapterIdx ? ' active' : '');
    dot.dataset.label = label;
    dot.dataset.stop = String(ch.stop);
    dot.setAttribute('aria-label', `Jump to ${label}`);
    dot.addEventListener('click', () => {
      stopAutoTour();
      scrollToProgress(ch.stop);
    });
    rail.appendChild(dot);
  });
  return Array.from(rail.querySelectorAll('.chapter-dot'));
}

function renderWishes() {
  const list = document.getElementById('wishes-list');
  const openWishesBtn = document.getElementById('open-wishes-btn');
  const modalCountEl = document.getElementById('modal-wishes-count');
  if (openWishesBtn) openWishesBtn.textContent = `${t('wishesWall')} (${wishes.length})`;
  if (modalCountEl) modalCountEl.textContent = String(wishes.length);
  if (!list) return;

  list.innerHTML = '';
  if (wishes.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'wishes-hint';
    empty.textContent = t('emptyWishes');
    list.appendChild(empty);
    return;
  }

  wishes.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'wish-item';

    const head = document.createElement('div');
    head.className = 'wish-head';

    const author = document.createElement('strong');
    author.textContent = item.name;

    const badge = document.createElement('span');
    badge.className = 'wish-badge';
    badge.textContent =
      item.status === 'yes' ? t('badgeYes') : item.status === 'maybe' ? t('badgeMaybe') : t('badgeNo');

    head.append(author, badge);
    card.appendChild(head);

    if (item.message) {
      const msg = document.createElement('p');
      msg.className = 'wish-msg';
      msg.textContent = item.message;
      card.appendChild(msg);
    }

    if (item.status === 'yes' && item.guests) {
      const meta = document.createElement('div');
      meta.className = 'wish-meta';
      const word = Number(item.guests) === 1 ? t('guestSingle') : t('guestPlural');
      meta.textContent = `${item.guests} ${word}`;
      card.appendChild(meta);
    }

    list.appendChild(card);
  });
}

let chapterDots = [];

function applyLanguage() {
  const c = INVITATION_CONFIG;
  const isTa = currentLang === 'ta';
  document.documentElement.lang = isTa ? 'ta' : 'en';

  document.title = `${c.groomName} & ${c.brideName} — 3D Royal Wedding Invitation`;
  document.getElementById('loader-tamil').textContent = c.tamilTitle;
  document.getElementById('loader-names').textContent = `${c.groomName} & ${c.brideName}`;
  document.getElementById('hud-monogram').textContent = c.monogram;

  document.getElementById('lang-label').textContent = t('langToggle');
  document.getElementById('auto-tour-label').textContent = autoTourActive ? t('pause') : t('autoTour');
  document.getElementById('sound-label').textContent = t('sound');

  document.getElementById('hero-tamil').textContent = c.tamilTitle;
  document.getElementById('hero-subtitle').textContent = isTa && c.subtitleTamil ? c.subtitleTamil : c.subtitle;
  document.getElementById('hero-groom').textContent = isTa ? c.groomTamil : c.groomName;
  document.getElementById('hero-bride').textContent = isTa ? c.brideTamil : c.brideName;
  document.getElementById('hero-date').textContent = isTa && c.weddingDateTamil ? c.weddingDateTamil : c.weddingDate;
  document.getElementById('scroll-cue-text').textContent = t('scrollCue');

  document.getElementById('cd-days-lbl').textContent = t('cdDays');
  document.getElementById('cd-hours-lbl').textContent = t('cdHrs');
  document.getElementById('cd-mins-lbl').textContent = t('cdMin');
  document.getElementById('cd-secs-lbl').textContent = t('cdSec');

  document.getElementById('blessing-tamil').textContent = c.blessingTamil;
  document.getElementById('blessing-title').textContent = t('blessingTitle');
  document.getElementById('blessing-quote').textContent =
    isTa && c.blessingQuoteTamil ? c.blessingQuoteTamil : c.blessingQuote;
  document.getElementById('groom-heading').textContent = isTa
    ? `${c.groomTamil} (${c.groomName})`
    : `${c.groomName} (${c.groomTamil})`;
  document.getElementById('groom-parents').textContent =
    isTa && c.groomParentsTamil ? c.groomParentsTamil : c.groomParents;
  document.getElementById('bride-heading').textContent = isTa
    ? `${c.brideTamil} (${c.brideName})`
    : `${c.brideName} (${c.brideTamil})`;
  document.getElementById('bride-parents').textContent =
    isTa && c.brideParentsTamil ? c.brideParentsTamil : c.brideParents;

  document.getElementById('muhurtham-kicker').textContent = t('muhurthamKicker');
  document.getElementById('muhurtham-title').textContent = t('muhurthamTitle');
  document.getElementById('label-wedding-date').textContent = t('weddingDateLbl');
  document.getElementById('label-auspicious-time').textContent = t('auspiciousTimeLbl');
  document.getElementById('label-reception').textContent = t('receptionLbl');
  document.getElementById('muhurtham-date').textContent =
    isTa && c.weddingDateTamil ? c.weddingDateTamil : c.weddingDate;
  document.getElementById('muhurtham-time').textContent = c.muhurthamTime;
  const recDate = isTa && c.receptionDateTamil ? c.receptionDateTamil : c.receptionDate;
  document.getElementById('reception-summary').textContent = recDate
    ? `${recDate} • ${c.receptionTime}`
    : c.receptionTime;
  document.getElementById('add-calendar-btn').textContent = t('addCalendar');

  document.getElementById('events-kicker').textContent = t('eventsKicker');
  document.getElementById('events-title').textContent = t('eventsTitle');
  buildEventsList();

  document.getElementById('venue-kicker').textContent = t('venueKicker');
  document.getElementById('venue-name').textContent = isTa && c.venueNameTamil ? c.venueNameTamil : c.venueName;
  document.getElementById('venue-address').textContent =
    isTa && c.venueAddressTamil ? c.venueAddressTamil : c.venueAddress;
  document.getElementById('venue-note').textContent = isTa && c.venueNoteTamil ? c.venueNoteTamil : c.venueNote;
  document.getElementById('venue-map-link').href = c.mapUrl;
  document.getElementById('venue-map-link').textContent = t('viewMap');

  const phoneLink = document.getElementById('venue-phone-link');
  if (c.contactPhone) {
    phoneLink.href = `tel:${c.contactPhone.replace(/[^\d+]/g, '')}`;
    phoneLink.textContent = `${t('call')} (${c.contactPhone})`;
    phoneLink.hidden = false;
  } else {
    phoneLink.hidden = true;
  }

  document.getElementById('finale-title').textContent = t('finaleTitle');
  document.getElementById('finale-body').textContent = t('finaleBody');
  document.getElementById('open-rsvp-btn').textContent = t('openRsvp');
  document.getElementById('open-wishes-btn').textContent = `${t('wishesWall')} (${wishes.length})`;

  document.getElementById('share-btn').textContent = t('shareInvite');
  document.getElementById('whatsapp-btn').textContent = t('whatsapp');
  document.getElementById('replay-btn').textContent = t('replay');

  // RSVP modal text
  document.getElementById('rsvp-kicker').textContent = t('rsvpKicker');
  document.getElementById('rsvp-title').textContent = t('rsvpTitle');
  document.getElementById('tab-rsvp').textContent = t('tabRsvp');
  document.getElementById('tab-wishes-label').textContent = t('tabWishes');
  document.getElementById('label-rsvp-name').textContent = t('labelName');
  document.getElementById('rsvp-name').placeholder = t('placeholderName');
  document.getElementById('label-rsvp-status').textContent = t('labelStatus');

  const statusSelect = document.getElementById('rsvp-status');
  statusSelect.options[0].textContent = t('statusYes');
  statusSelect.options[1].textContent = t('statusMaybe');
  statusSelect.options[2].textContent = t('statusNo');

  document.getElementById('label-rsvp-guests').textContent = t('labelGuests');
  document.getElementById('label-rsvp-message').textContent = t('labelMessage');
  document.getElementById('rsvp-message').placeholder = I18N[currentLang].placeholderMessage(
    isTa ? c.groomTamil : c.groomName,
    isTa ? c.brideTamil : c.brideName
  );
  document.getElementById('rsvp-submit-btn').textContent = t('submitRsvp');
  document.getElementById('rsvp-success-title').textContent = t('successTitle');
  document.getElementById('view-wishes-after-btn').textContent = t('viewWishesAfter');
  document.getElementById('rsvp-done-btn').textContent = t('returnBtn');
  document.getElementById('wishes-hint').textContent = t('wishesHint');

  chapterDots = buildChapterRail();
  const activeCh = c.chapters[activeChapterIdx] || c.chapters[0];
  document.getElementById('chapter-caption').textContent =
    isTa && activeCh.labelTamil ? activeCh.labelTamil : activeCh.label;

  renderWishes();
  updateCountdown();
}

function updateCountdown() {
  const c = INVITATION_CONFIG;
  const cdWrap = document.getElementById('countdown');
  const cdStatus = document.getElementById('countdown-status');
  const targetMs = new Date(c.weddingDateISO).getTime();
  if (!Number.isFinite(targetMs)) {
    cdWrap.hidden = true;
    return;
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    cdWrap.hidden = true;
    cdStatus.hidden = false;
    cdStatus.textContent = diff > -24 * 60 * 60 * 1000 ? t('cdToday') : t('cdPast');
    return;
  }

  cdWrap.hidden = false;
  cdStatus.hidden = true;
  const totalSecs = Math.floor(diff / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}

function toICSDate(isoString) {
  const d = new Date(isoString);
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeICS(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

function downloadWeddingCalendar() {
  const c = INVITATION_CONFIG;
  const start = toICSDate(c.weddingDateISO);
  const end = toICSDate(c.muhurthamEndISO || c.weddingDateISO);
  const now = toICSDate(new Date().toISOString());
  const description = [
    `${c.groomName} & ${c.brideName} Wedding Celebration`,
    `Muhurtham: ${c.muhurthamTime}`,
    `Reception: ${c.receptionDate} • ${c.receptionTime}`,
    `Venue: ${c.venueName}, ${c.venueAddress}`,
    `Map: ${c.mapUrl}`,
    `Contact: ${c.contactPhone}`
  ].join('\n');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//3D Royal Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${start}-${c.groomName.toLowerCase()}-${c.brideName.toLowerCase()}@wedding`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeICS(`${c.groomName} & ${c.brideName} — Wedding Muhurtham`)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(`${c.venueName}, ${c.venueAddress}`)}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${c.groomName}-${c.brideName}-Wedding.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t('toastCalendar'));
}

function getInviteUrl() {
  const loc = window.location.href;
  if (loc.startsWith('http') && !loc.includes('127.0.0.1') && !loc.includes('localhost')) {
    return loc;
  }
  return INVITATION_CONFIG.shareUrl || loc;
}

async function shareInvitation() {
  const c = INVITATION_CONFIG;
  const url = getInviteUrl();
  const title = `${c.groomName} & ${c.brideName} — 3D Royal Wedding Invitation`;
  const text = `You are warmly invited to the wedding of ${c.groomName} & ${c.brideName} on ${c.weddingDate} at ${c.venueName}!`;

  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      showToast(t('toastCopied'));
      return;
    } catch {
      // fall through
    }
  }
  showToast(t('toastShareFail'));
}

function shareOnWhatsApp() {
  const c = INVITATION_CONFIG;
  const url = getInviteUrl();
  const msg = `✦ ${c.tamilTitle} ✦\nWe joyfully invite you to the wedding of ${c.groomName} & ${c.brideName}!\n📅 ${c.weddingDate} (${c.muhurthamTime})\n📍 ${c.venueName}, ${c.venueAddress}\n\nExplore our 3D Wedding Invitation:\n${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

function getMaxScroll() {
  return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}

function scrollToProgress(progress, instant = false) {
  const y = Math.max(0, Math.min(1, progress)) * getMaxScroll();
  window.scrollTo({ top: y, behavior: instant ? 'auto' : 'smooth' });
}

function isInteractiveTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('button, a, input, select, textarea, .modal-card, .hud-top, .chapter-rail')
  );
}

// Initialize app
applyLanguage();
const countdownInterval = setInterval(updateCountdown, 1000);

const container = document.getElementById('webgl-container');
const scene = new WeddingScene(container);
const audio = new WeddingAudio();

// Sync initial scroll position if browser restored scroll on refresh
const initialProgress = Math.max(0, Math.min(1, window.scrollY / getMaxScroll()));
scene.setScrollProgress(initialProgress);
scene.scrollCurrent = initialProgress;

const progressBar = document.getElementById('progress-bar');
const chapterCaption = document.getElementById('chapter-caption');
const storyCards = Array.from(document.querySelectorAll('.story-card'));

function stopAutoTour() {
  if (!autoTourActive) return;
  autoTourActive = false;
  document.getElementById('auto-tour-btn').classList.remove('active');
  document.getElementById('auto-tour-icon').textContent = '▶';
  document.getElementById('auto-tour-label').textContent = t('autoTour');
}

function toggleAutoTour() {
  autoTourActive = !autoTourActive;
  const btn = document.getElementById('auto-tour-btn');
  btn.classList.toggle('active', autoTourActive);
  document.getElementById('auto-tour-icon').textContent = autoTourActive ? '❚❚' : '▶';
  document.getElementById('auto-tour-label').textContent = autoTourActive ? t('pause') : t('autoTour');

  if (autoTourActive) {
    const current = window.scrollY / getMaxScroll();
    autoTourProgress = current >= 0.98 ? 0 : current;
  }
}

// Cancel auto-tour gracefully when user manually scrolls (ignore taps on HUD/buttons/modal!)
window.addEventListener(
  'wheel',
  (e) => {
    if (!isInteractiveTarget(e.target)) stopAutoTour();
  },
  { passive: true }
);
window.addEventListener(
  'touchstart',
  (e) => {
    if (!isInteractiveTarget(e.target)) stopAutoTour();
  },
  { passive: true }
);

window.addEventListener(
  'scroll',
  () => {
    if (autoTourActive) return;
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

// Trigger golden fireworks burst on double-tap/click in finale chapter
window.addEventListener('dblclick', (e) => {
  if (isInteractiveTarget(e.target) || !rsvpModal.hidden) return;
  if (activeChapterIdx >= 4) {
    scene.triggerCelebrationBurst();
    audio.playCelebration();
  }
});

// Controls
document.getElementById('brand-btn').addEventListener('click', () => {
  stopAutoTour();
  scrollToProgress(0);
});

document.getElementById('enter-palace-btn').addEventListener('click', () => {
  stopAutoTour();
  scrollToProgress(INVITATION_CONFIG.chapters[1].stop);
});

document.getElementById('replay-btn').addEventListener('click', () => {
  stopAutoTour();
  scrollToProgress(0);
});

document.getElementById('auto-tour-btn').addEventListener('click', toggleAutoTour);

document.getElementById('lang-btn').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ta' : 'en';
  writeStoredLang(currentLang);
  applyLanguage();
  showToast(t('toastLang'));
});

document.getElementById('sound-btn').addEventListener('click', async (e) => {
  const enabled = await audio.toggle();
  e.currentTarget.setAttribute('aria-pressed', String(enabled));
  document.getElementById('sound-icon').textContent = enabled ? '♫' : '♪';
});

document.getElementById('add-calendar-btn').addEventListener('click', downloadWeddingCalendar);
document.getElementById('share-btn').addEventListener('click', shareInvitation);
document.getElementById('whatsapp-btn').addEventListener('click', shareOnWhatsApp);

// RSVP & Wishes Modal handling
const rsvpModal = document.getElementById('rsvp-modal');
const rsvpForm = document.getElementById('rsvp-form');
const rsvpSuccess = document.getElementById('rsvp-success');
const rsvpStatus = document.getElementById('rsvp-status');
const rsvpGuestsField = document.getElementById('rsvp-guests-field');
const rsvpGuestsInput = document.getElementById('rsvp-guests');
const tabRsvp = document.getElementById('tab-rsvp');
const tabWishes = document.getElementById('tab-wishes');
const panelRsvp = document.getElementById('panel-rsvp');
const panelWishes = document.getElementById('panel-wishes');

function syncGuestsVisibility() {
  const attending = rsvpStatus.value !== 'no';
  rsvpGuestsField.hidden = !attending;
  rsvpGuestsInput.disabled = !attending;
}

rsvpStatus.addEventListener('change', syncGuestsVisibility);
syncGuestsVisibility();

function switchModalTab(tab) {
  const isRsvp = tab === 'rsvp';
  tabRsvp.classList.toggle('active', isRsvp);
  tabRsvp.setAttribute('aria-selected', String(isRsvp));
  tabWishes.classList.toggle('active', !isRsvp);
  tabWishes.setAttribute('aria-selected', String(!isRsvp));
  panelRsvp.hidden = !isRsvp;
  panelWishes.hidden = isRsvp;
  if (!isRsvp) renderWishes();
}

tabRsvp.addEventListener('click', () => switchModalTab('rsvp'));
tabWishes.addEventListener('click', () => switchModalTab('wishes'));

function openModal(initialTab = 'rsvp') {
  stopAutoTour();
  lastFocusedBeforeModal = document.activeElement;
  rsvpModal.hidden = false;
  rsvpForm.hidden = false;
  rsvpSuccess.hidden = true;
  document.body.classList.add('modal-open');
  switchModalTab(initialTab);
  syncGuestsVisibility();
  if (initialTab === 'rsvp') {
    setTimeout(() => document.getElementById('rsvp-name').focus(), 40);
  } else {
    setTimeout(() => document.getElementById('close-rsvp-btn').focus(), 40);
  }
}

function closeModal() {
  if (rsvpModal.hidden) return;
  rsvpModal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
  }
}

document.getElementById('open-rsvp-btn').addEventListener('click', () => openModal('rsvp'));
document.getElementById('open-wishes-btn').addEventListener('click', () => openModal('wishes'));
document.getElementById('view-wishes-after-btn').addEventListener('click', () => {
  rsvpForm.reset();
  syncGuestsVisibility();
  rsvpForm.hidden = false;
  rsvpSuccess.hidden = true;
  switchModalTab('wishes');
});
document.getElementById('close-rsvp-btn').addEventListener('click', closeModal);
document.getElementById('rsvp-done-btn').addEventListener('click', () => {
  rsvpForm.reset();
  syncGuestsVisibility();
  closeModal();
});
rsvpModal.addEventListener('click', (e) => {
  if (e.target === rsvpModal) closeModal();
});

// Keyboard shortcuts (Escape closes modal, arrows/PageUp/PageDown step chapters)
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !rsvpModal.hidden) {
    closeModal();
    return;
  }
  if (!rsvpModal.hidden || isInteractiveTarget(e.target)) return;

  const chapters = INVITATION_CONFIG.chapters;
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault();
    stopAutoTour();
    const next = Math.min(chapters.length - 1, activeChapterIdx + 1);
    scrollToProgress(chapters[next].stop);
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault();
    stopAutoTour();
    const prev = Math.max(0, activeChapterIdx - 1);
    scrollToProgress(chapters[prev].stop);
  } else if (e.key === 'Home') {
    e.preventDefault();
    stopAutoTour();
    scrollToProgress(0);
  } else if (e.key === 'End') {
    e.preventDefault();
    stopAutoTour();
    scrollToProgress(1);
  }
});

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('rsvp-name').value.trim() || 'Dear Guest';
  const status = rsvpStatus.value;
  const rawGuests = parseInt(rsvpGuestsInput.value, 10);
  const guests = Number.isFinite(rawGuests) ? Math.max(1, Math.min(12, rawGuests)) : 1;
  const message = document.getElementById('rsvp-message').value.trim();

  const entry = {
    id: `w-${Date.now()}`,
    name,
    status,
    guests: status === 'no' ? 0 : guests,
    message,
    createdAt: new Date().toISOString()
  };
  wishes = [entry, ...wishes];
  saveWishes(wishes);
  renderWishes();

  const guestWord = guests === 1 ? t('guestSingle') : t('guestPlural');
  const statusLine =
    currentLang === 'ta'
      ? status === 'yes'
        ? `${name}, உங்களை (${guests} ${guestWord}) அன்புடன் வரவேற்கிறோம்!`
        : status === 'maybe'
        ? `நன்றி ${name}! உங்கள் உறுதிப்படுத்தலை ஆவலுடன் எதிர்பார்க்கிறோம்.`
        : `தூரத்திலிருந்து உங்கள் அன்பான வாழ்த்துகளுக்கு நன்றி, ${name}!`
      : status === 'yes'
      ? `We are thrilled to welcome you (${guests} ${guestWord}), ${name}!`
      : status === 'maybe'
      ? `Thank you, ${name}! We look forward to hearing from you soon.`
      : `Thank you for your warm blessings from afar, ${name}!`;

  document.getElementById('rsvp-success-text').textContent = statusLine;
  rsvpForm.reset();
  syncGuestsVisibility();
  rsvpForm.hidden = true;
  rsvpSuccess.hidden = false;

  scene.triggerCelebrationBurst();
  audio.playCelebration();
});

// Compute card visibility smoothly from scroll progress (only touches DOM when changed!)
let lastOverlayProgress = -1;
let lastOverlayWidth = -1;
function updateOverlays(progress, force = false) {
  const vw = window.innerWidth;
  if (!force && Math.abs(progress - lastOverlayProgress) < 0.00015 && vw === lastOverlayWidth) {
    return;
  }
  lastOverlayProgress = progress;
  lastOverlayWidth = vw;

  progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;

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
    const ch = INVITATION_CONFIG.chapters[nearest];
    chapterCaption.textContent = currentLang === 'ta' && ch.labelTamil ? ch.labelTamil : ch.label;
    const chimeNotes = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
    audio.playChime(chimeNotes[nearest] || 523.25, 0.14);
  }

  // Smooth fade + gentle float for each card
  const isMobile = vw <= 768;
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

    const isInteractive = alpha > 0.35;
    const nextState = isInteractive ? '1' : '0';
    if (card.dataset.interactiveState !== nextState) {
      card.dataset.interactiveState = nextState;
      card.classList.toggle('interactive', isInteractive);
      card.setAttribute('aria-hidden', String(!isInteractive));
      card.inert = !isInteractive;
    }

    card.style.opacity = alpha.toFixed(3);

    if (alpha > 0.001 || force) {
      if (card.classList.contains('hero-card') || card.classList.contains('finale-card')) {
        card.style.transform = `translate(-50%, ${offset.toFixed(1)}px)`;
      } else if (isMobile) {
        card.style.transform = `translate(-50%, ${offset.toFixed(1)}px)`;
      } else {
        card.style.transform = `translateY(calc(-50% + ${offset.toFixed(1)}px))`;
      }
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

// Main RAF loop (automatically pauses when tab is hidden)
let rafId = 0;
let lastTime = performance.now();
let elapsed = 0;
let isTabHidden = document.hidden;

function animate(now) {
  if (isTabHidden) {
    rafId = 0;
    return;
  }
  rafId = requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  elapsed += dt;

  if (autoTourActive) {
    autoTourProgress += dt * 0.042; // ~24 seconds smooth full palace tour
    if (autoTourProgress >= 1) {
      autoTourProgress = 1;
      stopAutoTour();
    }
    scene.setScrollProgress(autoTourProgress);
    scrollToProgress(autoTourProgress, true);
  }

  const smoothProgress = scene.update(dt, elapsed);
  updateOverlays(smoothProgress, firstFrame);

  if (firstFrame) {
    firstFrame = false;
    setTimeout(() => loader.classList.add('hidden'), 280);
  }
}

document.addEventListener('visibilitychange', () => {
  isTabHidden = document.hidden;
  if (isTabHidden) {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  } else if (!rafId) {
    lastTime = performance.now();
    rafId = requestAnimationFrame(animate);
  }
});

rafId = requestAnimationFrame(animate);

window.addEventListener('pagehide', () => {
  cancelAnimationFrame(rafId);
  clearInterval(countdownInterval);
  clearTimeout(toastTimer);
  audio.dispose();
  scene.dispose();
});
