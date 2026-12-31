(() => {
'use strict';
// ------------------ MAIN APP SCRIPT ------------------

// Helper selectors for shorter syntax
const $ = (sel, ctx=document) => ctx.querySelector(sel);           // Select single element
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel)); // Select multiple elements

// Both languages are complete HTML pages, reachable even without JavaScript.
const german = document.documentElement.lang === 'de';
const label = (de, en) => german ? de : en;
function savedTheme(){
  try { return localStorage.getItem('theme'); }
  catch { return null; }
}

// ------------------ THEME HANDLER ------------------
function applyTheme(theme){
  try { if (savedTheme() !== theme) localStorage.setItem('theme', theme); }
  catch { /* Continue without storage in private browsers. */ }
  document.documentElement.classList.toggle('light', theme === 'light');
}

// Use native anchor navigation, including the quote link and history navigation.
const header = $('header');
const setHeaderHeight = () => {
  const offset = getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
  document.documentElement.style.setProperty('--header-height', offset + 'px');
};
setHeaderHeight();
if ('ResizeObserver' in window) new ResizeObserver(setHeaderHeight).observe(header);
else window.addEventListener('resize', setHeaderHeight);

// Keep the current section when changing languages. No form data goes in the URL.
const languageLink = $('#langBtn');
const otherPage = languageLink.getAttribute('href');
function updateLanguageLink(){
  const section = document.getElementById(location.hash.slice(1));
  languageLink.href = otherPage + (section?.matches('[data-page], #planning') ? location.hash : '');
}
updateLanguageLink();
window.addEventListener('hashchange', updateLanguageLink);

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

// ------------------ INITIALIZATION ------------------
$('#year').textContent = new Date().getFullYear();
applyTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark');

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!savedTheme()) {
    applyTheme(e.matches ? 'dark' : 'light');
  }
});

window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 4), {passive: true});

// Native radio controls work with touch, keyboard and assistive technology.
function makeStars(container, initial=0, readOnly=false){
  const stars = [];
  const paint = n => stars.forEach((star, i) => star.classList.toggle('active', i < n));
  container.replaceChildren();
  for(let i=1; i<=5; i++){
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>';
    stars.push(svg);
    if (readOnly) {
      container.appendChild(svg);
      continue;
    }
    const option = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'rating';
    radio.value = String(i);
    radio.required = true;
    const unit = i === 1 ? label('Stern', 'star') : label('Sterne', 'stars');
    radio.setAttribute('aria-label', i + ' ' + unit);
    radio.addEventListener('change', () => paint(i));
    option.addEventListener('mouseenter', () => paint(i));
    option.append(radio, svg);
    container.appendChild(option);
  }
  paint(initial);
  if (!readOnly) {
    container.onmouseleave = () => paint(Number($('input:checked', container)?.value || 0));
  }
}
makeStars($('#ratingStars'));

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
      stars.setAttribute('role', 'img');
      stars.setAttribute('aria-label', (r.rating || 0) + label(' von 5 Sternen', ' out of 5 stars'));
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
  makeStars($('#avgStars'), Math.round(avg), true);
  const number = avg.toLocaleString(german ? 'de-DE' : 'en-GB', {minimumFractionDigits: 1, maximumFractionDigits: 1});
  $('#avgText').textContent = docs.length ? number + ' / 5 (' + docs.length + ')' : '—';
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
    unavailable();
    console.warn('Reviews unavailable:', err.code);
  });
}
function unavailable(){
  $('#avgText').textContent = label('Zurzeit nicht verfügbar', 'Currently unavailable');
}
let requested = false;
function startReviews(){
  requested = true;
  if (!onlineSite) { unavailable(); return; }
  getStore().then(watchReviews).catch(unavailable);
}
// Load Firestore near the review form, or immediately on a direct request.
if ('IntersectionObserver' in window) {
  const whenNear = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    whenNear.disconnect();
    startReviews();
  }, {rootMargin:'500px 0px'});
  whenNear.observe($('#reviewForm'));
} else startReviews();
window.addEventListener('online', () => { if (requested) startReviews(); });
// ------------------ END FIREBASE CONNECTION ------------------

let submitting = false;
const form = document.getElementById('reviewForm');
const submitButton = $('button[type="submit"]', form);
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (submitting) return;
  const name = document.getElementById('name').value.trim();
  const comment = document.getElementById('comment').value.trim();
  const rating = Number(form.elements.rating.value);

  if(!name || !comment || rating === 0){
    alert(document.documentElement.lang === 'de'
      ? 'Bitte füllen Sie alle Felder aus und wählen Sie Sterne.'
      : 'Please fill all fields and choose a star rating.');
    return;
  }

  submitting = true;
  submitButton.disabled = true;
  try {
    const store = await getStore();
    const {firestore:{addDoc, serverTimestamp}, reviewsCol} = store;
    watchReviews(store);
    await addDoc(reviewsCol, { name, comment, rating, ts: serverTimestamp() });
    form.reset();
    makeStars(document.getElementById('ratingStars'));
  } catch(err){
    console.error(err);
    alert(label('Bewertung konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.', 'Could not send review. Please try again later.'));
  } finally {
    submitting = false;
    submitButton.disabled = false;
  }
});
submitButton.disabled = false;
})();
