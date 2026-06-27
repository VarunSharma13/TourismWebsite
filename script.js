// ── Destinations data ──────────────────────────────────────────
const destinations = [
  // INDIA
  {id:1,name:"Taj Mahal",location:"Agra, Uttar Pradesh",country:"India",tag:"Heritage",filter:"india heritage",price:"From ₹15,000",img:"https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80",
   desc:"The crown jewel of India, the Taj Mahal is a UNESCO World Heritage Site that stands as an eternal testament to love. This ivory-white marble mausoleum, built by Emperor Shah Jahan, glows ethereally at sunrise and sunset.",
   details:[{l:"Duration",v:"3 Days"},{l:"Best Time",v:"Oct–Mar"},{l:"Type",v:"Heritage"}],
   highlights:["Sunrise view from Mehtab Bagh","Agra Fort visit","Fatehpur Sikri day trip","Yamuna riverboat ride","Local Mughal cuisine tour"]},
  {id:2,name:"Kerala Backwaters",location:"Alleppey, Kerala",country:"India",tag:"Nature",filter:"india",price:"From ₹22,000",img:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
   desc:"Drift through a labyrinthine network of lakes, canals and lagoons on a traditional houseboat. Kerala's backwaters offer an unparalleled window into village life, coconut groves, and the lush green soul of South India.",
   details:[{l:"Duration",v:"5 Days"},{l:"Best Time",v:"Sep–Mar"},{l:"Type",v:"Nature"}],
   highlights:["Houseboat overnight stay","Munroe Island canoe tour","Ayurvedic spa retreat","Kuttanad rice paddies","Kumarakom bird sanctuary"]},
  {id:3,name:"Jaipur — Pink City",location:"Rajasthan, India",country:"India",tag:"Culture",filter:"india heritage",price:"From ₹18,000",img:"https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=80",
   desc:"The Pink City enchants with its rose-hued architecture, magnificent forts, and vibrant bazaars. From the hilltop Amber Fort to the intricate Hawa Mahal, Jaipur is a living canvas of Rajput grandeur and Mughal influence.",
   details:[{l:"Duration",v:"4 Days"},{l:"Best Time",v:"Oct–Mar"},{l:"Type",v:"Culture"}],
   highlights:["Amber Fort elephant ride","Hawa Mahal sunrise","City Palace exploration","Camel safari at Thar Desert","Block printing workshop"]},
  {id:4,name:"Goa Beaches",location:"Goa, India",country:"India",tag:"Beach",filter:"india island",price:"From ₹12,000",img:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
   desc:"From the serene shores of Palolem to the energetic sands of Baga, Goa delivers an irresistible mix of Portuguese colonial charm, golden beaches, seafood feasts, and vibrant nightlife that keeps travelers coming back forever.",
   details:[{l:"Duration",v:"6 Days"},{l:"Best Time",v:"Nov–Feb"},{l:"Type",v:"Beach"}],
   highlights:["Palolem & Anjuna Beach","Old Goa churches tour","Dudhsagar Waterfall trek","Sunset cruise on Mandovi","Cashew feni tasting"]},
  {id:5,name:"Ladakh",location:"Jammu & Kashmir, India",country:"India",tag:"Adventure",filter:"india adventure",price:"From ₹35,000",img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
   desc:"At the roof of the world, Ladakh stuns with otherworldly landscapes — turquoise Pangong Lake reflecting the sky, ancient Buddhist monasteries clinging to cliffs, and mountain passes standing sentinel at 5,000+ meters.",
   details:[{l:"Duration",v:"7 Days"},{l:"Best Time",v:"Jun–Sep"},{l:"Type",v:"Adventure"}],
   highlights:["Pangong Tso Lake","Hemis & Thiksey Monasteries","Khardung La Pass","Nubra Valley camel safari","Zanskar River rafting"]},
  {id:6,name:"Varanasi",location:"Uttar Pradesh, India",country:"India",tag:"Spiritual",filter:"india heritage",price:"From ₹10,000",img:"https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600&q=80",
   desc:"The spiritual capital of India, Varanasi is one of the world's oldest living cities. Witness the hypnotic Ganga Aarti ceremony at dusk, navigate ancient lanes filled with temples, and experience life at its most raw and profound.",
   details:[{l:"Duration",v:"3 Days"},{l:"Best Time",v:"Oct–Mar"},{l:"Type",v:"Spiritual"}],
   highlights:["Ganga Aarti at Dashashwamedh","Sunrise boat on the Ganges","Sarnath Buddhist site","Banaras silk weaving","Kashi Vishwanath Temple"]},
  {id:7,name:"Andaman Islands",location:"Andaman & Nicobar",country:"India",tag:"Island",filter:"india island",price:"From ₹28,000",img:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
   desc:"Crystal-clear waters, pristine coral reefs, and lush rainforests make the Andaman Islands an Indian treasure. Snorkel beside sea turtles, explore the haunting Cellular Jail, and unwind on beaches ranked among Asia's finest.",
   details:[{l:"Duration",v:"6 Days"},{l:"Best Time",v:"Nov–Apr"},{l:"Type",v:"Island"}],
   highlights:["Radhanagar Beach","Havelock scuba diving","Neil Island cycling","Cellular Jail sound & light show","Sea walking experience"]},
  {id:8,name:"Hampi",location:"Karnataka, India",country:"India",tag:"Heritage",filter:"india heritage",price:"From ₹14,000",img:"https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80",
   desc:"A surreal landscape of giant boulders strewn across ancient ruins, Hampi was once the mighty Vijayanagara Empire's capital. This UNESCO site transports you through time with its 1,600+ monuments, temples and bazaars.",
   details:[{l:"Duration",v:"3 Days"},{l:"Best Time",v:"Oct–Feb"},{l:"Type",v:"Heritage"}],
   highlights:["Virupaksha Temple","Vittala Temple chariot","Elephant stables","Matanga Hill sunrise","Tungabhadra river coracle"]},
  {id:9,name:"Manali & Spiti",location:"Himachal Pradesh, India",country:"India",tag:"Adventure",filter:"india adventure",price:"From ₹25,000",img:"https://images.unsplash.com/photo-1575550959106-5a7defe28b56?w=600&q=80",
   desc:"From apple orchards and pine forests to barren moonscapes and ancient monasteries, the Manali–Spiti circuit is Himachal Pradesh at its most dramatic. Rohtang Pass, Key Monastery, and Chandratal Lake await.",
   details:[{l:"Duration",v:"8 Days"},{l:"Best Time",v:"May–Oct"},{l:"Type",v:"Adventure"}],
   highlights:["Rohtang Pass","Key Monastery","Chandratal Lake camping","Solang Valley skiing","Pin Valley national park"]},
  {id:10,name:"Rann of Kutch",location:"Gujarat, India",country:"India",tag:"Culture",filter:"india adventure",price:"From ₹16,000",img:"https://images.unsplash.com/photo-1570458436416-b8fcccfe883f?w=600&q=80",
   desc:"The Great Rann of Kutch transforms into an otherworldly white salt desert under the full moon — one of India's most breathtaking natural spectacles. Witness during the Rann Utsav festival with folk music, crafts and cultural performances.",
   details:[{l:"Duration",v:"4 Days"},{l:"Best Time",v:"Nov–Feb"},{l:"Type",v:"Culture"}],
   highlights:["Full moon salt desert walk","Rann Utsav festival","Dholavira Harappan ruins","Bhuj craft shopping","Wild ass sanctuary safari"]},

  // EUROPE
  {id:11,name:"Santorini",location:"Cyclades, Greece",country:"Greece",tag:"Europe",filter:"europe island",price:"From $1,299",img:"https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
   desc:"Perched on volcanic cliffs above the azure Aegean, Santorini is every bit as breathtaking as the photographs suggest. Iconic blue-domed churches, sunsets that paint the sky orange over Oia, and volcanic beaches make it unforgettable.",
   details:[{l:"Duration",v:"5 Days"},{l:"Best Time",v:"Apr–Oct"},{l:"Type",v:"Island"}],
   highlights:["Oia sunset viewpoint","Caldera boat tour","Akrotiri archaeological site","Wine tasting at Santo Wines","Black beach at Perissa"]},
  {id:12,name:"Amalfi Coast",location:"Campania, Italy",country:"Italy",tag:"Europe",filter:"europe",price:"From $1,599",img:"https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=600&q=80",
   desc:"The Amalfi Coast is one of Europe's most celebrated coastlines — a dramatic stretch of cliffs, lemon groves, and pastel-colored villages tumbling to the Mediterranean. Every bend in the corniche road reveals another postcard.",
   details:[{l:"Duration",v:"6 Days"},{l:"Best Time",v:"May–Sep"},{l:"Type",v:"Coastal"}],
   highlights:["Positano village stroll","Path of the Gods hike","Ravello Villa Rufolo","Limoncello factory tour","Boat trip to Capri"]},
  {id:13,name:"Norwegian Fjords",location:"Western Norway",country:"Norway",tag:"Adventure",filter:"europe adventure",price:"From $2,199",img:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80",
   desc:"Sail through the world's deepest and most dramatic fjords — Sognefjord and Geirangerfjord — where sheer rock walls plunge thousands of feet into mirrored water, and waterfalls cascade from snowy plateaus above.",
   details:[{l:"Duration",v:"7 Days"},{l:"Best Time",v:"May–Sep"},{l:"Type",v:"Nature"}],
   highlights:["Geirangerfjord UNESCO cruise","Trolltunga hike","Northern Lights (winter)","Bergen Bryggen wharf","Flåm railway scenic journey"]},
  {id:14,name:"Swiss Alps",location:"Jungfrau Region, Switzerland",country:"Switzerland",tag:"Adventure",filter:"europe adventure",price:"From $2,799",img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
   desc:"The Swiss Alps deliver Europe's most dramatic mountain scenery. From the Jungfraujoch 'Top of Europe' to cozy mountain villages, this is a playground for skiers, hikers, and luxury seekers in equal measure.",
   details:[{l:"Duration",v:"7 Days"},{l:"Best Time",v:"Jun–Sep, Dec–Feb"},{l:"Type",v:"Adventure"}],
   highlights:["Jungfraujoch summit","Grindelwald skiing","Interlaken paragliding","Matterhorn view from Zermatt","Lauterbrunnen valley walk"]},
  {id:15,name:"Prague",location:"Bohemia, Czech Republic",country:"Czech Republic",tag:"Heritage",filter:"europe heritage",price:"From $899",img:"https://images.unsplash.com/photo-1541849546-216549ae216d?w=600&q=80",
   desc:"The City of a Hundred Spires enchants with its fairy-tale medieval architecture, Charles Bridge at golden hour, and a vibrant café culture that draws writers, artists, and dreamers from across the world.",
   details:[{l:"Duration",v:"4 Days"},{l:"Best Time",v:"Apr–Oct"},{l:"Type",v:"Culture"}],
   highlights:["Prague Castle complex","Charles Bridge at sunrise","Old Town Square & clock","Jazz club evening","Czech beer trail"]},

  // ASIA
  {id:16,name:"Kyoto",location:"Kansai, Japan",country:"Japan",tag:"Asia",filter:"asia heritage",price:"From $2,099",img:"https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&q=80",
   desc:"Japan's ancient capital is a living museum of temples, tea ceremonies, and bamboo groves. Arashiyama's bamboo pathway, the golden Kinkakuji pavilion, and the thousands of vermillion torii gates of Fushimi Inari are unforgettable.",
   details:[{l:"Duration",v:"6 Days"},{l:"Best Time",v:"Mar–May, Oct–Nov"},{l:"Type",v:"Heritage"}],
   highlights:["Fushimi Inari torii gates","Arashiyama bamboo grove","Gion geisha district","Kinkakuji golden pavilion","Traditional tea ceremony"]},
  {id:17,name:"Bali",location:"Lesser Sunda Islands, Indonesia",country:"Indonesia",tag:"Island",filter:"asia island",price:"From $1,199",img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
   desc:"The Island of the Gods weaves spirituality into every rice terrace and temple step. Ubud's cultural heart, Seminyak's surf and style, and Uluwatu's clifftop sunsets create a destination that feeds every kind of traveler's soul.",
   details:[{l:"Duration",v:"7 Days"},{l:"Best Time",v:"Apr–Oct"},{l:"Type",v:"Island"}],
   highlights:["Tegallalang rice terraces","Uluwatu sunset ceremony","Mount Batur sunrise hike","Seminyak beach clubs","Ubud cooking class"]},
  {id:18,name:"Dubai",location:"United Arab Emirates",country:"UAE",tag:"Asia",filter:"asia",price:"From $1,499",img:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
   desc:"Where the desert meets the ultramodern, Dubai is a city of superlatives — tallest building, largest mall, most ambitious architecture. Yet beneath the spectacle lies a rich Emirati culture waiting to be discovered in old Dubai.",
   details:[{l:"Duration",v:"5 Days"},{l:"Best Time",v:"Nov–Mar"},{l:"Type",v:"City"}],
   highlights:["Burj Khalifa observation deck","Desert safari & dune bashing","Dubai Creek & Gold Souk","Palm Jumeirah & Atlantis","Dubai Frame view"]},
  {id:19,name:"Angkor Wat",location:"Siem Reap, Cambodia",country:"Cambodia",tag:"Heritage",filter:"asia heritage",price:"From $899",img:"https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600&q=80",
   desc:"The world's largest religious monument rises from the Cambodian jungle in extraordinary splendour. Angkor Wat's intricate bas-reliefs, Bayon's enigmatic stone faces, and Ta Prohm's tree-roots swallowing walls defy imagination.",
   details:[{l:"Duration",v:"4 Days"},{l:"Best Time",v:"Nov–Mar"},{l:"Type",v:"Heritage"}],
   highlights:["Angkor Wat sunrise","Bayon temple face towers","Ta Prohm jungle temple","Banteay Srei pink sandstone","Tonle Sap lake floating village"]},

  // AMERICAS
  {id:20,name:"Machu Picchu",location:"Cusco Region, Peru",country:"Peru",tag:"Adventure",filter:"americas adventure heritage",price:"From $1,899",img:"https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&q=80",
   desc:"The Lost City of the Incas emerges from the clouds at 2,430 metres above sea level — a feat of ancient engineering that continues to astonish the world. Approach via the legendary Inca Trail for the full pilgrimage experience.",
   details:[{l:"Duration",v:"6 Days"},{l:"Best Time",v:"May–Oct"},{l:"Type",v:"Adventure"}],
   highlights:["Sun Gate Inca Trail arrival","Huayna Picchu summit hike","Sacred Valley of the Incas","Cusco colonial old town","Rainbow Mountain (Vinicunca)"]},
  {id:21,name:"Patagonia",location:"Santa Cruz, Argentina",country:"Argentina",tag:"Adventure",filter:"americas adventure",price:"From $2,499",img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
   desc:"At the end of the Earth, Patagonia's Torres del Paine National Park delivers scenery of jaw-dropping scale — impossibly blue glaciers, jagged granite towers, and pampas stretching to the horizon under vast Patagonian skies.",
   details:[{l:"Duration",v:"9 Days"},{l:"Best Time",v:"Nov–Mar"},{l:"Type",v:"Adventure"}],
   highlights:["Torres del Paine W Trek","Perito Moreno Glacier walk","El Chaltén hiking base","Calafate & condor spotting","Estancia gaucho experience"]},

  // ISLANDS
  {id:22,name:"Maldives",location:"Indian Ocean",country:"Maldives",tag:"Island",filter:"island",price:"From $3,499",img:"https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80",
   desc:"A constellation of 1,200 coral islands scattered across the Indian Ocean, the Maldives is the definition of paradise — overwater bungalows hovering above impossibly clear lagoons, vibrant reefs, and unmatched seclusion.",
   details:[{l:"Duration",v:"7 Days"},{l:"Best Time",v:"Nov–Apr"},{l:"Type",v:"Island"}],
   highlights:["Overwater villa sunrise","Coral reef snorkelling","Bioluminescent beach at night","Whale shark swimming","Sunset dolphin cruise"]},
  {id:23,name:"Iceland",location:"North Atlantic",country:"Iceland",tag:"Adventure",filter:"europe adventure island",price:"From $2,899",img:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80",
   desc:"Land of fire and ice, Iceland serves up volcanoes, geysers, glaciers, and the spectacular Northern Lights — all accessible from Reykjavík. In summer, the midnight sun turns the landscape into a neon dreamscape.",
   details:[{l:"Duration",v:"8 Days"},{l:"Best Time",v:"Jun–Aug & Sep–Mar"},{l:"Type",v:"Adventure"}],
   highlights:["Northern Lights / Aurora","Golden Circle geysers","Blue Lagoon geothermal spa","Vatnajökull glacier hike","Whale watching Húsavík"]},
  {id:24,name:"New Zealand",location:"South Island",country:"New Zealand",tag:"Adventure",filter:"island adventure",price:"From $2,699",img:"https://images.unsplash.com/photo-1469521669194-babb45599def?w=600&q=80",
   desc:"Middle-earth brought to life — New Zealand's South Island packs fiords, glaciers, volcanic lakes, and pristine wilderness into one spectacular island. Milford Sound, Queenstown and Mount Cook define adventure travel here.",
   details:[{l:"Duration",v:"10 Days"},{l:"Best Time",v:"Dec–Mar"},{l:"Type",v:"Adventure"}],
   highlights:["Milford Sound fiord cruise","Queenstown bungee jumping","Franz Josef Glacier hike","Lake Tekapo stargazing","Hobbiton movie set"]},
];

let currentFilter = 'all';

// ── Render destinations ─────────────────────────────────────────
function renderDestinations(filter) {
  const grid = document.getElementById('destinationsGrid');
  const filtered = filter === 'all' ? destinations : destinations.filter(d => d.filter.includes(filter));
  grid.innerHTML = '';
  if (filtered.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:rgba(255,255,255,.4);font-size:var(--font-size-lg)">No destinations found for this filter.</div>';
    return;
  }
  filtered.forEach((d, i) => {
    const card = document.createElement('article');
    card.className = 'dest-card';
    card.setAttribute('tabindex','0');
    card.setAttribute('role','listitem');
    card.setAttribute('aria-label',`${d.name}, ${d.location}`);
    card.style.animationDelay = `${i * 0.06}s`;
    card.innerHTML = `
      <img src="${d.img}" alt="${d.name}" loading="lazy"/>
      <div class="dest-card-overlay"></div>
      <div class="dest-card-arrow">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M8 3l5 5-5 5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="dest-card-content">
        <span class="dest-card-tag">${d.tag}</span>
        <h3 class="dest-card-name">${d.name}</h3>
        <div class="dest-card-meta">
          <span class="dest-card-location">📍 ${d.location}</span>
          <span class="dest-card-price">${d.price} <span>/ person</span></span>
        </div>
      </div>`;
    card.addEventListener('click', () => openModal(d));
    card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();openModal(d);} });
    grid.appendChild(card);
  });
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.filter === filter);
    t.setAttribute('aria-selected', t.dataset.filter === filter);
  });
  renderDestinations(filter);
}

document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => setFilter(tab.dataset.filter));
});

renderDestinations('all');

// ── Modal ───────────────────────────────────────────────────────
function openModal(d) {
  document.getElementById('modalImg').src = d.img;
  document.getElementById('modalImg').alt = d.name;
  document.getElementById('modalTag').textContent = d.tag;
  document.getElementById('modalTitle').textContent = d.name;
  document.getElementById('modalLoc').textContent = '📍 ' + d.location;
  document.getElementById('modalDesc').textContent = d.desc;
  document.getElementById('modalPrice').textContent = d.price;
  document.getElementById('modalDetails').innerHTML = d.details.map(item =>
    `<div class="modal-detail-item"><div class="modal-detail-label">${item.l}</div><div class="modal-detail-value">${item.v}</div></div>`
  ).join('');
  document.getElementById('modalHighlights').innerHTML = d.highlights.map(h =>
    `<span class="highlight-chip">${h}</span>`
  ).join('');
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalBackdrop').addEventListener('click', closeModal);
document.getElementById('modalBook').addEventListener('click', () => {
  closeModal();
  openAuth('signup');
});
document.addEventListener('keydown', e => { if(e.key==='Escape'){closeModal();closeAuth();} });

// ── Auth ────────────────────────────────────────────────────────
function openAuth(mode) {
  document.getElementById('authOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  clearAuthMessages();
  if(mode === 'signup') switchAuthTab('signup');
  else switchAuthTab('login');
}
function closeAuth() {
  document.getElementById('authOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('loginForm').style.display = isLogin ? 'block' : 'none';
  document.getElementById('signupForm').style.display = isLogin ? 'none' : 'block';
  document.getElementById('loginSwitchText').style.display = isLogin ? 'block' : 'none';
  document.getElementById('loginTab').classList.toggle('active', isLogin);
  document.getElementById('signupTab').classList.toggle('active', !isLogin);
  document.getElementById('loginTab').setAttribute('aria-selected', isLogin);
  document.getElementById('signupTab').setAttribute('aria-selected', !isLogin);
  clearAuthMessages();
}
function clearAuthMessages() {
  document.getElementById('authError').style.display = 'none';
  document.getElementById('authSuccess').style.display = 'none';
}
function showAuthError(msg) {
  const el = document.getElementById('authError');
  el.textContent = msg; el.style.display = 'block';
  document.getElementById('authSuccess').style.display = 'none';
}
function showAuthSuccess(msg) {
  const el = document.getElementById('authSuccess');
  el.textContent = msg; el.style.display = 'block';
  document.getElementById('authError').style.display = 'none';
}

document.getElementById('authClose').addEventListener('click', closeAuth);
document.getElementById('authBackdrop').addEventListener('click', closeAuth);
document.getElementById('loginTab').addEventListener('click', () => switchAuthTab('login'));
document.getElementById('signupTab').addEventListener('click', () => switchAuthTab('signup'));
document.getElementById('navLogin').addEventListener('click', () => openAuth('login'));
document.getElementById('navSignup').addEventListener('click', () => openAuth('signup'));
document.getElementById('switchToSignup').addEventListener('click', () => switchAuthTab('signup'));
document.getElementById('switchToLogin').addEventListener('click', () => switchAuthTab('login'));

// Login submit
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPassword').value;
  if (!email || !pass) { showAuthError('Please fill in all fields.'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAuthError('Please enter a valid email address.'); return; }
  if (pass.length < 6) { showAuthError('Password must be at least 6 characters.'); return; }
  const btn = document.getElementById('loginForm').querySelector('.auth-submit');
  btn.textContent = 'Signing in...'; btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Sign In to Voyara'; btn.disabled = false;
    showAuthSuccess(`✈️ Welcome back! You're now signed in as ${email}`);
    setTimeout(() => { closeAuth(); showToast('Welcome back to Voyara! 🌍','success'); },1500);
  }, 1200);
});

// Signup submit
document.getElementById('signupForm').addEventListener('submit', e => {
  e.preventDefault();
  const first = document.getElementById('signupFirst').value.trim();
  const last = document.getElementById('signupLast').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass = document.getElementById('signupPassword').value;
  if (!first||!last) { showAuthError('Please enter your full name.'); return; }
  if (!email) { showAuthError('Please enter your email address.'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAuthError('Please enter a valid email address.'); return; }
  if (pass.length < 8) { showAuthError('Password must be at least 8 characters.'); return; }
  const btn = document.getElementById('signupForm').querySelector('.auth-submit');
  btn.textContent = 'Creating account...'; btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Create My Account'; btn.disabled = false;
    showAuthSuccess(`🎉 Account created! Welcome to Voyara, ${first}!`);
    setTimeout(() => { closeAuth(); showToast(`Welcome aboard, ${first}! Let's explore the world. 🌏`,'success'); },1500);
  }, 1400);
});

// Google auth
['googleLogin','googleSignup'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    showAuthSuccess('🔗 Connecting to Google... (Demo mode)');
    setTimeout(() => { closeAuth(); showToast('Signed in with Google! 🚀','success'); },1000);
  });
});

// Forgot password
document.getElementById('forgotLink').addEventListener('click', () => {
  const email = document.getElementById('loginEmail').value.trim();
  if (!email) { showAuthError('Enter your email address first.'); return; }
  showAuthSuccess(`📧 Password reset link sent to ${email}! Check your inbox.`);
});

// Password toggle
document.querySelectorAll('.password-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    input.type = input.type === 'password' ? 'text' : 'password';
    btn.innerHTML = input.type === 'text'
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  });
});

// ── Toast ───────────────────────────────────────────────────────
let toastTimer;
function showToast(msg, type='') {
  const t = document.getElementById('toast');
  clearTimeout(toastTimer);
  t.textContent = msg;
  t.className = 'toast show ' + type;
  toastTimer = setTimeout(() => t.className = 'toast', 3500);
}

// ── Newsletter ──────────────────────────────────────────────────
function submitNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('footerEmail').value.trim();
  if (!email) return;
  showToast(`🎉 Subscribed! Welcome to the Voyara community, ${email}!`,'success');
  document.getElementById('footerEmail').value = '';
}

// ── Hero search ─────────────────────────────────────────────────
document.getElementById('heroSearchBtn').addEventListener('click', () => {
  const where = document.getElementById('sh-where').value.trim();
  if (where) {
    document.getElementById('destinations').scrollIntoView({behavior:'smooth'});
    showToast(`Searching for trips to "${where}" ✈️`,'success');
  } else {
    document.getElementById('destinations').scrollIntoView({behavior:'smooth'});
  }
});

// Enter key on search inputs
['sh-where','sh-when','sh-who'].forEach(id => {
  document.getElementById(id).addEventListener('keydown', e => {
    if(e.key==='Enter') document.getElementById('heroSearchBtn').click();
  });
});

// ── Navbar scroll ───────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 60);
}, {passive:true});

// ── Reveal on scroll ────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');revObs.unobserve(e.target);} });
},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
revealEls.forEach(el => revObs.observe(el));

// ── Count up ────────────────────────────────────────────────────
function animateCount(el) {
  const target = parseInt(el.dataset.target), dur = 1800, start = performance.now();
  const tick = now => {
    const p = Math.min((now-start)/dur,1), ep = 1-Math.pow(1-p,3);
    el.textContent = Math.round(ep*target);
    if(p<1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){animateCount(e.target);cntObs.unobserve(e.target);} });
},{threshold:0.5});
document.querySelectorAll('.count-up').forEach(c => cntObs.observe(c));

// ── Orb parallax ───────────────────────────────────────────────
document.addEventListener('mousemove', e => {
  const x=(e.clientX/window.innerWidth-.5)*18, y=(e.clientY/window.innerHeight-.5)*18;
  document.querySelectorAll('.orb').forEach((o,i)=>{
    const f=(i+1)*.35; o.style.transform=`translate(${x*f}px,${y*f}px)`;
  });
},{passive:true});
