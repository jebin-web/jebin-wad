
// Images used in slideshow (Wikimedia Commons direct URLs - licensed appropriately)
const slideshowImages = [
  "https://upload.wikimedia.org/wikipedia/commons/1/11/Sunil_Chhetri_receiving_award_from_Naveen_Patnaik_in_2024.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/47/Sunil_Chhetri_%26_Anirudh_Thapa_Celebrating_goal.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/c/c5/Sunil_Chhetri.jpg"
];

const fixtures = [
  { date: "2025-03-19", teamA: "India", teamB: "Maldives", venue: "Shillong", score: "3 - 0", note:"Friendly" },
  { date: "2025-03-25", teamA: "India", teamB: "Bangladesh", venue: "Shillong", score: "0 - 0", note:"Asian Cup 2027 Qualifier" },
  { date: "2025-06-04", teamA: "Thailand", teamB: "India", venue: "Bangkok", score: "TBD", note:"Friendly" }
];

// Render slideshow
function initSlideshow() {
  const container = document.getElementById('slideshow');
  if (!container) return;
  slideshowImages.forEach((url, i) => {
    const div = document.createElement('div');
    div.className = 'slide' + (i===0 ? ' active' : '');
    div.style.backgroundImage = `url('${url}')`;
    container.appendChild(div);
  });
  // rotate
  let idx = 0;
  setInterval(()=>{
    const slides = document.querySelectorAll('.slide');
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 4000);
}

// Render fixtures
function renderFixtures() {
  const el = document.getElementById('fixturesList');
  if (!el) return;
  el.innerHTML = '';
  fixtures.forEach(f=>{
    const card = document.createElement('div');
    card.className = 'fixture-card';
    card.innerHTML = `<div class="date">${f.date}</div>
                      <div class="teams"><strong>${f.teamA}</strong> vs <strong>${f.teamB}</strong></div>
                      <div class="venue small">Venue: ${f.venue} • ${f.note}</div>
                      <div class="score">${f.score}</div>`;
    el.appendChild(card);
  });
  const next = fixtures.find(f => f.score === 'TBD') || fixtures[0];
  const nm = document.getElementById('nextMatch');
  if (nm) nm.textContent = `${next.teamA} vs ${next.teamB} — ${next.date} at ${next.venue}`;
}

// Gallery
function renderGallery() {
  const g = document.getElementById('galleryGrid');
  if (!g) return;
  slideshowImages.forEach(url => {
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Indian team / Sunil Chhetri';
    g.appendChild(img);
  });
}

// Simple demo lists for clubs/players
function renderClubs() {
  const el = document.getElementById('clubsList');
  if (!el) return;
  el.innerHTML = '<div class="fixture-card"><strong>Kolkata United</strong><div class="small">Kolkata • Est. 1936</div></div>';
}
function renderPlayers() {
  const el = document.getElementById('playersList');
  if (!el) return;
  el.innerHTML = '<div class="player-card fixture-card"><strong>Sunil Chhetri</strong><div class="small">Forward • #11 • India</div></div>';
}

// Registration form validation & localStorage demo
document.addEventListener('DOMContentLoaded', function(){
  initSlideshow();
  renderFixtures();
  renderGallery();
  // form handler
  const form = document.getElementById('regForm');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const pwd = document.getElementById('password').value;
      const cpwd = document.getElementById('confirmPassword').value;
      if (pwd !== cpwd) {
        document.getElementById('formMsg').textContent = 'Passwords do not match';
        document.getElementById('formMsg').style.color = '#d9534f';
        return;
      }
      // demo save to localStorage
      const data = {
        id: 'p_' + Date.now(),
        name: document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value,
        email: document.getElementById('email').value
      };
      const players = JSON.parse(localStorage.getItem('ifr_players') || '[]');
      players.push(data);
      localStorage.setItem('ifr_players', JSON.stringify(players));
      document.getElementById('formMsg').textContent = 'Registered successfully (demo).';
      document.getElementById('formMsg').style.color = '#0b5ed7';
      form.reset();
    });
  }
});
