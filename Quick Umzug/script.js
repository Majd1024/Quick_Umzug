(() => {
'use strict';
// ------------------ MAIN APP SCRIPT ------------------

// Helper selectors for shorter syntax
const $ = (sel, ctx=document) => ctx.querySelector(sel);           // Select single element
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel)); // Select multiple elements

// ------------------ MULTILINGUAL TEXT (i18n DICTIONARY) ------------------
// Contains translation keys and values for English (en) and German (de)
const dict = {
  en:{
    'nav.home':'Home','nav.services':'Services','nav.gallery':'Gallery','nav.reviews':'Reviews','nav.contact':'Contact',
    'hero.badge':'Trusted by 1,000+ Berliners',
    'hero.title':'Stress-free moving & transport — fast, careful, insured.',
    'hero.sub':'From studio flats to full houses, we pack, protect, and deliver on time. Get a free quote today.',
    'cta.quote':'Get a quote','cta.call':'Call now',
    'home.cards.0.t':'Professional Crew','home.cards.0.d':'Friendly workers trained to protect your furniture and floors.',
    'home.cards.1.t':'Flat, Fair Pricing','home.cards.1.d':'No surprises. Clear prices with everything included.',
    'home.cards.2.t':'Fully Insured','home.cards.2.d':'Your belongings are covered from A to B.',
    'services.title':'Our Services','services.sub':'Tailored to your move — choose what you need.',
    'services.items.0.t':'Apartment & House Moves','services.items.0.d':'Packing, loading, transport, unloading — end-to-end.',
    'services.items.1.t':'Furniture Assembly','services.items.1.d':' We bring tools and protect floors.',
    'services.items.2.t':'Office Relocation','services.items.2.d':'Minimal downtime, careful handling of electronics.',
    'services.items.3.t':'Disposal & Recycling','services.items.3.d':'Old furniture removal with proper recycling.',
    'gallery.title':'Gallery','gallery.sub':'Recent jobs and our protective packing.',
    'reviews.title':'Customer Reviews','reviews.sub':'Leave your review — it helps others choose with confidence.','reviews.avg':'Average rating',
    'form.name':'Your name','form.rating':'Your rating','form.comment':'Comment','form.submit':'Submit review',
    'contact.title':'Contact','contact.sub':'Quick quote? Send us photos on WhatsApp or call us now.',
    'contact.whatsapp.t':'WhatsApp','contact.whatsapp.d':'Message us with your moving list and photos.','contact.whatsapp.btn':'Chat on WhatsApp',
    'contact.phone.t':'Phone','contact.phone.d':'We speak English & German.','contact.phone.btn':'Call +49 176 5799 0309',
    'footer.rights':'All rights reserved.'
  },
  de:{
    'nav.home':'Start','nav.services':'Leistungen','nav.gallery':'Galerie','nav.reviews':'Bewertungen','nav.contact':'Kontakt',
    'hero.badge':'Vertraut von über 1.000 Berliner:innen',
    'hero.title':'Stressfreier Umzug & Transport – schnell, sorgfältig, versichert.',
    'hero.sub':'Vom Studio bis zum Haus: Wir verpacken, schützen und liefern pünktlich. Holen Sie sich jetzt ein Angebot.',
    'cta.quote':'Angebot anfragen','cta.call':'Jetzt anrufen',
    'home.cards.0.t':'Professionelles Team','home.cards.0.d':'Freundliche UmzugsArbeiter, die Möbel und Böden schützen.',
    'home.cards.1.t':'Faire Festpreise','home.cards.1.d':'Keine Überraschungen. Klare Preise mit allem inklusive.',
    'home.cards.2.t':'Voll versichert','home.cards.2.d':'Ihre Sachen sind von A bis B abgesichert.',
    'services.title':'Unsere Leistungen','services.sub':'Passend zu Ihrem Umzug – wählen Sie, was Sie brauchen.',
    'services.items.0.t':'Wohnungs- & Hausumzüge','services.items.0.d':'Packen, Laden, Transport, Entladen – alles aus einer Hand.',
    'services.items.1.t':'Möbelmontage','services.items.1.d':'Wir bringen Werkzeug mit und schützen die Böden.',
    'services.items.2.t':'Büroumzug','services.items.2.d':'Minimale Ausfallzeit, sorgfältiger Umgang mit Elektronik.',
    'services.items.3.t':'Entsorgung & Recycling','services.items.3.d':'Altmöbel fachgerecht entsorgen lassen.',
    'gallery.title':'Galerie','gallery.sub':'Aktuelle Einsätze und unser Schutzverpacken.',
    'reviews.title':'Kundenbewertungen','reviews.sub':'Teilen Sie Ihre Erfahrung – das hilft anderen bei der Wahl.','reviews.avg':'Durchschnittsbewertung',
    'form.name':'Ihr Name','form.rating':'Ihre Bewertung','form.comment':'Kommentar','form.submit':'Bewertung senden',
    'contact.title':'Kontakt','contact.sub':'Schnelles Angebot? Senden Sie uns Fotos per WhatsApp oder rufen Sie an.',
    'contact.whatsapp.t':'WhatsApp','contact.whatsapp.d':'Schicken Sie uns Ihre Umzugsliste und Fotos.','contact.whatsapp.btn':'Auf WhatsApp chatten',
    'contact.phone.t':'Telefon','contact.phone.d':'Wir sprechen Deutsch & Englisch.','contact.phone.btn':'Anrufen: +49 176 5799 0309',
    'footer.rights':'Alle Rechte vorbehalten.'
  }
};


// ------------------ APP STATE ------------------
// Always start in German
function savedTheme(){
  try { return localStorage.getItem('theme'); }
  catch { return null; }
}
const state = {
  lang: 'de',
  theme: savedTheme() || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
};

// ------------------ LANGUAGE HANDLER ------------------
// Updates all elements with [data-i18n] using the chosen dictionary
function applyLang(lang){
  state.lang = lang;
  document.documentElement.lang = (lang === 'de' ? 'de' : 'en');
  
  $$('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    const t = (dict[lang] || {})[k];
    if(typeof t !== 'undefined') el.textContent = t;
  });
}

// ------------------ THEME HANDLER ------------------
function applyTheme(theme){
  state.theme = theme;
  try { if (savedTheme() !== theme) localStorage.setItem('theme', theme); }
  catch { /* Continue without storage in private browsers. */ }
  document.documentElement.classList.toggle('light', theme === 'light');
}

$$('[data-page]').forEach(s => { s.hidden = false; s.removeAttribute('hidden'); });

// ------------------ SMOOTH SCROLL NAVIGATION ------------------
function scrollToId(id){
  const el = document.getElementById(id.slice(1)); if(!el) return;
  const h = $('header')?.offsetHeight || 0;
  const y = el.getBoundingClientRect().top + window.scrollY - h - 6;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

$$('.nav-links a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const id = a.getAttribute('href');
    scrollToId(id);
    try { history.replaceState(null, '', id); } catch { /* Local file preview. */ }
  }, { passive: false });
});

const links = $$('.nav-links a');
if ('IntersectionObserver' in window) {
const io = new IntersectionObserver((ents) => {
  ents.forEach(e => {
    if(e.isIntersecting){
      const id = '#' + e.target.id;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
    }
  });
}, { root: null, rootMargin: '-55% 0px -40% 0px', threshold: 0 });
$$('[data-page]').forEach(sec => io.observe(sec));
}

// ------------------ BUTTON EVENTS ------------------
$('#langBtn')?.addEventListener('click', () => applyLang(state.lang === 'en' ? 'de' : 'en'));
$('#themeBtn')?.addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));

// ------------------ INITIALIZATION ------------------
$('#year').textContent = new Date().getFullYear();
applyTheme(state.theme);
applyLang('de'); // Always load German on startup

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!savedTheme()) {
    applyTheme(e.matches ? 'dark' : 'light');
  }
});

if(location.hash){ setTimeout(() => scrollToId(location.hash), 80); }

const header = $('header');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 4), {passive: true});

// ------------------ STAR RATING CREATOR ------------------
function makeStars(container, initial=0, readOnly=false){
  if(!container) return;
  container.innerHTML = '';
  const n = 5; const stars = [];

  for(let i=1; i<=n; i++){
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.style.width = '22px'; svg.style.height = '22px';
    svg.innerHTML = '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>';
    if(initial >= i) svg.classList.add('active');
    if(!readOnly){
      svg.addEventListener('mouseenter', () => {
        stars.forEach((s, idx) => s.classList.toggle('active', idx < i));
      });
      svg.addEventListener('click', () => { ratingState.value = i; });
    }
    container.appendChild(svg);
    stars.push(svg);
  }
  if(!readOnly){
    container.onmouseleave = () => {
      stars.forEach((s, idx) => s.classList.toggle('active', idx < (ratingState.value || 0)));
    };
  }
}

const ratingState = { value: 0 };
makeStars(document.getElementById('ratingStars'));

// ------------------ RENDER REVIEWS ------------------
function renderReviews(docs){
  const list = $('#reviewsList');
  const items = document.createDocumentFragment();
  let sum = 0;

  if(docs.length === 0){
    const empty = document.createElement('div');
    empty.className = 'muted';
    empty.textContent = (document.documentElement.lang === 'de')
      ? 'Noch keine Bewertungen.'
      : 'No reviews yet.';
    items.appendChild(empty);
  } else {
    docs.forEach(d => {
      const r = d.data();
      sum += (r.rating || 0);

      const card = document.createElement('div');
      card.className = 'review';

      const name = document.createElement('div');
      name.style.fontWeight = '700';
      name.textContent = r.name || 'Anon';

      const stars = document.createElement('div');
      stars.className = 'stars';
      makeStars(stars, r.rating || 0, true);

      const text = document.createElement('p');
      text.className = 'muted';
      text.textContent = r.comment || '';

      card.append(name, stars, text);
      items.appendChild(card);
    });
  }

  list.replaceChildren(items);
  const avg = docs.length ? (sum / docs.length) : 0;
  makeStars(document.getElementById('avgStars'), Math.round(avg), true);
  document.getElementById('avgText').textContent = `${avg.toFixed(1)} (${docs.length})`;
}

// ------------------ FIREBASE REVIEWS ------------------
// Local files are previews. Only the hosted site connects to the review store.
const onlineSite = location.protocol === 'https:' || location.protocol === 'http:';
let storePromise;
async function connectReviews(){
  const [{initializeApp}, firestore] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore.js')
  ]);
  const firebaseConfig = {
    apiKey: "AIzaSyBmJNUtDlMl8LFoK5H8hIVn6QecFm6JJgo",
    authDomain: "quick-umzug.firebaseapp.com",
    projectId: "quick-umzug",
    storageBucket: "quick-umzug.firebasestorage.app",
    messagingSenderId: "335118579637",
    appId: "1:335118579637:web:26acbbeb6539b5b1decbfc",
    measurementId: "G-W42QQ3YHE2"
  };
  const appFB = initializeApp(firebaseConfig);
  const db = firestore.getFirestore(appFB);
  return { firestore, reviewsCol: firestore.collection(db, 'reviews') };
}

function getStore(){
  if(!onlineSite) return Promise.reject(new Error('Offline preview'));
  if(!storePromise) {
    storePromise = connectReviews().catch(err => {
      storePromise = null;
      throw err;
    });
  }
  return storePromise;
}

let listening = false;
function watchReviews({firestore, reviewsCol}){
  if (listening) return;
  const {query, orderBy, limit, onSnapshot} = firestore;
  const q = query(reviewsCol, orderBy('ts', 'desc'), limit(100));
  listening = true;
  onSnapshot(q, snap => renderReviews(snap.docs.slice().reverse()), err => {
    listening = false;
    console.warn('Reviews unavailable:', err.code);
  });
}
function startReviews(){
  if (onlineSite) getStore().then(watchReviews).catch(() => {
    console.warn('Reviews unavailable. Navigation and contact links are still active.');
  });
}
startReviews();
window.addEventListener('online', startReviews);
// ------------------ END FIREBASE CONNECTION ------------------

let submitting = false;
const form = document.getElementById('reviewForm');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (submitting) return;
  const name = document.getElementById('name').value.trim();
  const comment = document.getElementById('comment').value.trim();
  const rating = ratingState.value || 0;

  if(!name || !comment || rating === 0){
    alert(document.documentElement.lang === 'de'
      ? 'Bitte füllen Sie alle Felder aus und wählen Sie Sterne.'
      : 'Please fill all fields and choose a star rating.');
    return;
  }

  submitting = true;
  try {
    const store = await getStore();
    const {firestore:{addDoc, serverTimestamp}, reviewsCol} = store;
    watchReviews(store);
    await addDoc(reviewsCol, { name, comment, rating, ts: serverTimestamp() });
    ratingState.value = 0;
    form.reset();
    makeStars(document.getElementById('ratingStars'));
  } catch(err){
    console.error(err);
    alert('Could not send review. Please try again later.');
  } finally {
    submitting = false;
  }
});
})();
