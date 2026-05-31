'use strict';

// =====================================================
// STATE
// =====================================================
const state = {
  currentPage: 'home',
  cart: [],
  cartCount: 0,
  booking: { court: null, date: null, timeSlot: null, selectedCourt: null, coach: null, paymentMethod: null, step: 1, price: 0, total: 0 },
  coachBooking: { coach: null, date: null, timeSlot: null, duration: 1, paymentMethod: null, total: 0 },
  contentBooking: { type: null, seleb: null, paymentMethod: null },
  productOrder: { product: null, qty: 1, paymentMethod: null },
};

// =====================================================
// DATA — LAPANGAN
// =====================================================
const courts = [
  { id: 1, name: 'Padelify Metropolitan Mall', area: 'Metropolitan Mall, Bekasi Barat', type: 'premium', photo: 'Assets/AF Padel Metropolitan Mall Bekasi.png', rating: 4.9, reviews: 312, price: 325000, peakPrice: 425000, available: true, courts: ['Court A1', 'Court A2', 'Court B1', 'Court B2'], bookedCourts: ['Court A2'], facilities: ['AC', 'Loker', 'Shower', 'Kafetaria', 'Parkir Luas'], coaches: [1, 2] },
  { id: 2, name: 'Padelify Perjuangan', area: 'Jl. Perjuangan, Bekasi Utara', type: 'premium', photo: 'Assets/AF Padel Perjuangan.png', rating: 4.8, reviews: 247, price: 325000, peakPrice: 400000, available: true, courts: ['Court 1', 'Court 2', 'Court 3'], bookedCourts: ['Court 1'], facilities: ['AC', 'Loker', 'Shower', 'Foodcourt', 'Musholla'], coaches: [3, 4] },
  { id: 3, name: 'Agafi Court Social Padel Hub', area: 'Bekasi Selatan', type: 'regular', photo: 'Assets/Agafi Court - Social Padel Hub.png', rating: 4.7, reviews: 189, price: 265000, peakPrice: 340000, available: true, courts: ['Court A', 'Court B', 'Court C'], bookedCourts: [], facilities: ['Parkir', 'Lounge', 'Kantin', 'WiFi'], coaches: [5] },
  { id: 4, name: 'GoPlay Padel Bekasi', area: 'Bekasi Barat', type: 'regular', photo: 'Assets/GOPLAY PADEL BEKASI.png', rating: 4.6, reviews: 203, price: 250000, peakPrice: 325000, available: true, courts: ['Court A1', 'Court A2', 'Court B1'], bookedCourts: ['Court B1'], facilities: ['Tribun', 'Parkir', 'Toilet', 'Mini Bar'], coaches: [1, 3] },
  { id: 5, name: 'Kinetic Padel Arena', area: 'Bekasi Selatan', type: 'premium', photo: 'Assets/Kinetic Padel Arena.png', rating: 4.9, reviews: 298, price: 325000, peakPrice: 425000, available: true, courts: ['Court 1', 'Court 2', 'Court 3', 'Court 4'], bookedCourts: ['Court 2'], facilities: ['AC', 'Loker VIP', 'Shower', 'Restaurant', 'Parkir Valet'], coaches: [2, 4, 5] },
];

// =====================================================
// DATA — COACHES (real photos for 3)
// =====================================================
const coaches = [
  { id: 1, name: 'Arka Noma', photo: 'Coach/Arka Noma.jpeg', speciality: 'All Levels · Teknik Dasar', level: 'PRO', rating: 4.9, reviews: 215, experience: '8 Thn', students: '340+', pricePerHour: 250000, available: true },
  { id: 2, name: 'Ayreen Alana', photo: 'Coach/Ayreen Alana.jpeg', speciality: 'Beginner Friendly · Footwork', level: 'CERTIFIED', rating: 4.8, reviews: 187, experience: '5 Thn', students: '210+', pricePerHour: 200000, available: true },
  { id: 3, name: 'Kemas Aksa', photo: 'Coach/Kemas Aksa.jpeg', speciality: 'Advanced · Taktik & Strategi', level: 'MASTER', rating: 4.9, reviews: 302, experience: '10 Thn', students: '500+', pricePerHour: 350000, available: true },
];

// =====================================================
// DATA — PRODUK MARKETPLACE (8 real photos, B2B)
// =====================================================
const products = [
  { id: 1, name: 'Siux Electra ST4 Pro 2025', category: 'raket', vendor: 'Euro Padel', vendorLink: 'https://www.tokopedia.com/search?st=product&q=siux+electra+st4', photo: 'Market/Siux Electra ST4 2025.jpeg', price: 3800000, originalPrice: 4500000, rating: 4.9, reviews: 187, discount: '-16%', description: 'Raket karbon 15K premium dari Siux. Frame ultra-ringan dengan sweet spot lebar. Power dan kontrol sempurna untuk player kompetitif.' },
  { id: 2, name: 'Carlton Piranha Strike Black Green', category: 'raket', vendor: 'Carlton Sport ID', vendorLink: 'https://www.tokopedia.com/search?st=product&q=carlton+piranha+strike', photo: 'Market/Raket Padel Carlton Piranha Strike Black Green.jpeg', price: 2200000, originalPrice: 2750000, rating: 4.7, reviews: 143, discount: '-20%', description: 'Raket padel Carlton Piranha Strike edisi Black Green. Fiberglass composite dengan balance sedang. Cocok untuk pemain serba bisa.' },
  { id: 3, name: 'Padel Balls Pro (3 pcs)', category: 'bola', vendor: 'Wilson Indonesia', vendorLink: 'https://www.tokopedia.com/search?st=product&q=wilson+padel+balls', photo: 'Market/Padel Balls .jpeg', price: 85000, originalPrice: 100000, rating: 4.8, reviews: 445, discount: '-15%', description: 'Bola padel standar WPT tekanan optimal dan daya tahan tinggi. Cocok untuk semua jenis lapangan indoor maupun outdoor.' },
  { id: 4, name: 'Padel Pants Pro Slim Fit', category: 'pakaian', vendor: 'Padelify Apparel', vendorLink: 'https://www.tokopedia.com/search?st=product&q=padel+pants+pro', photo: 'Market/Padel Pants Pro.jpeg', price: 245000, originalPrice: 295000, rating: 4.7, reviews: 178, discount: '-17%', description: 'Celana padel slim fit stretch 4 arah. Kantong samping aman untuk bola. Quick-dry fabric, anti-UV, ringan dan nyaman.' },
  { id: 5, name: 'Polo Shirt Padel Edition', category: 'pakaian', vendor: 'Padelify Apparel', vendorLink: 'https://www.tokopedia.com/search?st=product&q=polo+shirt+padel', photo: 'Market/Polo Shirt Padel.jpeg', price: 285000, originalPrice: 350000, rating: 4.8, reviews: 201, discount: '-19%', description: 'Polo shirt padel premium dengan teknologi quick-dry dan UV protection. Desain modern, ringan, dan nyaman dipakai seharian.' },
  { id: 6, name: 'Siux Pro Tas Padel Backpack', category: 'tas', vendor: 'Siux Official', vendorLink: 'https://www.tokopedia.com/search?st=product&q=siux+pro+tas+padel', photo: 'Market/Siux Pro Tas Padel.jpeg', price: 450000, originalPrice: 580000, rating: 4.7, reviews: 223, discount: '-22%', description: 'Tas padel backpack Siux Pro dengan kompartemen raket terpisah, ventilasi sepatu, dan slot organizer. Bahan waterproof premium.' },
  { id: 7, name: 'Grip Overgrip Karakal Padel (10 pcs)', category: 'aksesoris', vendor: 'Karakal Store', vendorLink: 'https://www.tokopedia.com/search?st=product&q=karakal+overgrip+padel', photo: 'Market/Grip Overgrip Karakel Padel.jpeg', price: 120000, originalPrice: 150000, rating: 4.6, reviews: 389, discount: '-20%', description: 'Overgrip premium anti-slip Karakal. Daya serap keringat tinggi dan durabilitas unggul. Isi 10 pcs per pack.' },
  { id: 8, name: 'Sweatband Set Premium (3 pcs)', category: 'aksesoris', vendor: 'Nike ID', vendorLink: 'https://www.tokopedia.com/search?st=product&q=sweatband+set+premium+nike', photo: 'Market/Sweatband Set Premium.jpeg', price: 95000, originalPrice: 120000, rating: 4.6, reviews: 267, discount: '-21%', description: 'Set sweatband kepala dan tangan premium Nike. Bahan terry cloth ultra-absorbent. Cocok untuk sesi intensif di lapangan.' },
];

// =====================================================
// DATA — SELEBGRAM (3 real people)
// =====================================================
const selebgrams = [
  { id: 1, name: 'Anya Geraldine', handle: '@anyageraldine', photo: 'Konten/Selebgram/Anya Geraldine.jpeg', followers: '4.2M', price: 15000000, niche: 'Lifestyle · Fashion · Sport', verified: true },
  { id: 2, name: 'Davina Karamoy', handle: '@davinakaramoy', photo: 'Konten/Selebgram/Davina Karamoy.jpeg', followers: '3.8M', price: 12000000, niche: 'Beauty · Fitness · Travel', verified: true },
  { id: 3, name: 'Jerome Polin', handle: '@jeromepolin', photo: 'Konten/Selebgram/Jerome Polin.jpeg', followers: '8.5M', price: 25000000, niche: 'Education · Sport · Lifestyle', verified: true },
];

// =====================================================
// DATA — TIM KONTEN (4 people, all rating 4.9)
// =====================================================
const timKonten = [
  { id: 1, name: 'Mechtildis Sevira', role: 'Content Creator & Photographer', photo: 'Konten/Tim Konten/Mechtildis Sevira.jpeg', speciality: 'Foto · Reels · Branding', rating: 4.9, projects: '120+' },
  { id: 2, name: 'Sherly Octaviani', role: 'Videographer & Editor', photo: 'Konten/Tim Konten/Sherly Octaviani.jpeg', speciality: 'Video · Motion · TikTok', rating: 4.9, projects: '95+' },
  { id: 3, name: 'Vincent Esteevan', role: 'Creative Director', photo: 'Konten/Tim Konten/Vincent Esteevan.jpeg', speciality: 'Strategy · Full Production', rating: 4.9, projects: '200+' },
  { id: 4, name: 'Nicholas Nathanael', role: 'Social Media Specialist', photo: 'Konten/Tim Konten/Nicholas Nathanael.jpeg', speciality: 'Content · Engagement · Growth', rating: 4.9, projects: '80+' },
];

// =====================================================
// DATA — TUTORIALS (with YouTube embeds for 2 basic)
// =====================================================
const tutorials = {
  basic: [
    { id: 1, title: 'Cara Memegang Raket yang Benar', duration: '8 min', photo: 'Tutorial/Basic/Cara Memegang Raket.jpeg', youtube: 'https://www.youtube.com/embed/B_tRre1W5e4', level: 'basic', free: true },
    { id: 2, title: 'Teknik Servis Padel yang Benar', duration: '12 min', photo: 'Tutorial/Basic/Teknik Servis Padel.jpeg', youtube: 'https://www.youtube.com/embed/tTKIF6BJ_Ms', level: 'basic', free: true },
  ],
  intermediate: [
    { id: 3, title: 'Positioning & Court Coverage', duration: '24 min', photo: 'Tutorial/Intermediate/Positioning dan Court Coverage.jpeg', youtube: null, level: 'intermediate', free: false },
    { id: 4, title: 'Smash Profesional', duration: '25 min', photo: 'Tutorial/Intermediate/Smash Profesional.jpeg', youtube: null, level: 'intermediate', free: false },
  ],
  advanced: [
    { id: 5, title: 'Taktik Kompetisi & Match Analysis', duration: '35 min', photo: 'Tutorial/Advanced/Taktik Kompetisi.jpeg', youtube: null, level: 'advanced', free: false },
    { id: 6, title: 'Persiapan Turnamen Kompetitif', duration: '50 min', photo: 'Tutorial/Advanced/Persiapan Turnamen Kompetitif .jpeg', youtube: null, level: 'advanced', free: false },
  ],
};

// =====================================================
// DATA — TEAM CONTENT PACKAGES
// =====================================================
const teamPackages = [
  { icon: '📷', title: 'Paket Foto', desc: 'Sesi foto profesional lapangan & aktivitas padel. 20 foto hi-res + editing.', price: 750000, sub: 'Termasuk: 2 jam sesi foto + retouching' },
  { icon: '🎬', title: 'Paket Video Reels', desc: 'Video pendek 30-60 detik untuk Instagram/TikTok. Musik + caption + hashtag.', price: 1200000, sub: 'Termasuk: Pengambilan + editing + motion graphics' },
  { icon: '🎥', title: 'Paket Full Production', desc: 'Produksi konten lengkap: foto, video, caption, dan strategi posting.', price: 2500000, sub: 'Termasuk: Tim 3 orang + 1 hari produksi' },
];

// =====================================================
// HELPERS
// =====================================================
function formatPrice(p) {
  return 'Rp\u00a0' + p.toLocaleString('id-ID');
}
function renderStars(r) { return '★'.repeat(Math.floor(r)); }
function addHour(t) { const [h,m]=t.split(':').map(Number); return `${String(h+1).padStart(2,'0')}:${String(m).padStart(2,'0')}`; }

function showToast(msg, type='success') {
  const container=document.getElementById('toastContainer');
  const toast=document.createElement('div');
  toast.className=`toast ${type}`;
  const icons={success:'✓',error:'✕',warning:'!'};
  toast.innerHTML=`<span class="toast-icon">${icons[type]||'✓'}</span><span class="toast-msg">${msg}</span>`;
  container.appendChild(toast);
  setTimeout(()=>{ toast.style.opacity='0'; toast.style.transform='translateX(100px)'; toast.style.transition='all 0.3s ease'; setTimeout(()=>toast.remove(),300); },3000);
}
function openModal(id) { const el=document.getElementById(id); if(el){el.classList.add('active'); document.body.style.overflow='hidden';} }
function closeModal(id) { const el=document.getElementById(id); if(el){el.classList.remove('active'); document.body.style.overflow='';} }

// =====================================================
// PAYMENT METHODS HELPER — real logos, no emoji
// =====================================================
const PAYMENT_METHODS = [
  { id: 'GoPay',     name: 'GoPay',     img: 'Payment/Gopay.png' },
  { id: 'DANA',      name: 'DANA',      img: 'Payment/Dana.png' },
  { id: 'ShopeePay', name: 'ShopeePay', img: 'Payment/ShopeePay.png' },
  { id: 'BCA',       name: 'BCA',       img: 'Payment/BCA.png' },
  { id: 'Mandiri',   name: 'Mandiri',   img: 'Payment/Mandiri.png' },
  { id: 'QRIS',      name: 'QRIS',      img: 'Payment/QRIS.png' },
];

function paymentMethodsHTML(selectFn) {
  return `<div class="payment-methods">${PAYMENT_METHODS.map(m=>`
    <div class="payment-method" onclick="${selectFn}(this,'${m.id}')">
      <div class="payment-icon"><img src="${m.img}" alt="${m.name}" style="width:38px;height:38px;object-fit:contain;" /></div>
      <div class="payment-name">${m.name}</div>
    </div>`).join('')}</div>`;
}

// =====================================================
// PAGE NAVIGATION
// =====================================================
function showPage(pageName) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const pg=document.getElementById(`page-${pageName}`);
  if(pg) pg.classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  const navEl=document.getElementById(`nav-${pageName}`);
  if(navEl) navEl.classList.add('active');
  state.currentPage=pageName;
  window.scrollTo({top:0,behavior:'smooth'});
  if(pageName==='booking') renderBookingCourts();
  if(pageName==='marketplace') renderProducts('semua');
  if(pageName==='coach') renderCoaches();
  if(pageName==='tutorial') renderTutorials('basic');
  if(pageName==='content') initContentPage();
}

// =====================================================
// NAVBAR
// =====================================================
window.addEventListener('scroll',()=>{ document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>50); });
document.getElementById('hamburger').addEventListener('click',()=>{ document.getElementById('mobileMenu').classList.add('open'); });
document.getElementById('mobileMenuClose').addEventListener('click',closeMobileMenu);
function closeMobileMenu() { document.getElementById('mobileMenu').classList.remove('open'); }

// =====================================================
// ANIMATIONS
// =====================================================
const observer=new IntersectionObserver((entries)=>{ entries.forEach(e=>{if(e.isIntersecting) e.target.classList.add('visible');}); },{threshold:0.1});
function observeAnimated() { document.querySelectorAll('.fade-in-up').forEach(el=>observer.observe(el)); }

// =====================================================
// COURT CARDS
// =====================================================
function courtCardHTML(c) {
  const availColor=c.available?'var(--green-primary)':'#ef4444';
  return `
  <div class="court-card fade-in-up" onclick="openCourtModal(${c.id})">
    <div style="height:180px;overflow:hidden;position:relative;background:linear-gradient(135deg,#0d2b1a,#0f172a);">
      <img src="${c.photo}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none'" />
      <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 60%);"></div>
      <div class="court-badge ${c.type==='premium'?'premium':''}" style="position:absolute;top:12px;right:12px;">${c.type==='premium'?'Premium':'Regular'}</div>
    </div>
    <div class="court-body">
      <div class="court-name">${c.name}</div>
      <div class="court-location">📍 ${c.area}</div>
      <div class="court-rating">
        <span class="stars">${renderStars(c.rating)}</span>
        <span class="rating-num">${c.rating}</span>
        <span class="rating-count">(${c.reviews} ulasan)</span>
        <span style="margin-left:8px;font-size:0.75rem;color:${availColor};">
          <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${availColor};margin-right:4px;"></span>${c.available?'Tersedia':'Penuh'}
        </span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
        ${c.facilities.slice(0,3).map(f=>`<span style="padding:2px 8px;background:rgba(255,255,255,0.04);border-radius:50px;font-size:0.68rem;color:var(--gray-400);">${f}</span>`).join('')}
      </div>
      <div class="court-footer">
        <div class="court-price"><div class="price-amount" style="white-space:nowrap;">${formatPrice(c.price)}</div><div class="price-unit">/jam</div></div>
        <button class="btn-book-now" onclick="event.stopPropagation();openCourtModal(${c.id})">${c.available?'Book Now':'Penuh'}</button>
      </div>
    </div>
  </div>`;
}

function renderBookingCourts(filter='all') {
  const grid=document.getElementById('bookingCourtsGrid');
  if(!grid) return;
  let list=courts;
  if(filter==='regular') list=courts.filter(c=>c.type==='regular');
  else if(filter==='premium') list=courts.filter(c=>c.type==='premium');
  grid.innerHTML=list.map(c=>courtCardHTML(c)).join('');
  observeAnimated();
}

function filterCourts(btn,filter) {
  document.querySelectorAll('#page-booking .filter-chip').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderBookingCourts(filter);
}

// =====================================================
// COURT BOOKING MODAL
// =====================================================
let currentCourt=null;

function openCourtModal(courtId) {
  currentCourt=courts.find(c=>c.id===courtId);
  if(!currentCourt) return;
  state.booking={court:currentCourt,date:null,timeSlot:null,selectedCourt:null,coach:null,paymentMethod:null,step:1,price:0,total:0};
  document.getElementById('courtModalTitle').textContent=currentCourt.name;
  document.getElementById('courtModalLocation').textContent='📍 '+currentCourt.area;
  document.getElementById('courtDetailName').textContent=currentCourt.name;
  document.getElementById('courtDetailInfo').textContent=`${currentCourt.type==='premium'?'Premium':'Regular'} · Indoor · ${currentCourt.courts.length} Court`;
  document.getElementById('courtDetailTags').innerHTML=currentCourt.facilities.map(f=>`<span style="padding:2px 10px;background:rgba(34,197,94,0.08);border:1px solid rgba(34,197,94,0.15);border-radius:50px;font-size:0.68rem;color:var(--green-primary);">${f}</span>`).join('');
  const today=new Date().toISOString().split('T')[0];
  const di=document.getElementById('bookingDate');
  di.min=today; di.value=today; state.booking.date=today;
  renderTimeSlots(); goToStep(1); openModal('courtModal');
}

function renderTimeSlots() {
  const slots=['06:00','07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00'];
  const booked=['09:00','18:00','19:00'], peak=['17:00','18:00','19:00','20:00','21:00'];
  document.getElementById('timeSlotsGrid').innerHTML=slots.map(slot=>{
    const isBooked=booked.includes(slot),isPeak=peak.includes(slot),price=isPeak?currentCourt.peakPrice:currentCourt.price;
    return `<div class="time-slot ${isBooked?'booked':''}" onclick="${isBooked?'':`selectTimeSlot(this,'${slot}',${price})`}" data-slot="${slot}"><div>${slot}</div><div class="time-slot-label">${isBooked?'Penuh':(isPeak?'Peak':formatPrice(price/1000)+'k')}</div></div>`;
  }).join('');
}

function selectTimeSlot(el,slot,price) {
  document.querySelectorAll('.time-slot').forEach(s=>s.classList.remove('selected'));
  el.classList.add('selected'); state.booking.timeSlot=slot; state.booking.price=price;
  const btn=document.getElementById('toStep2Btn'); btn.disabled=false; btn.style.opacity='1';
}

document.getElementById('bookingDate').addEventListener('change',function(){
  state.booking.date=this.value; state.booking.timeSlot=null;
  document.querySelectorAll('.time-slot').forEach(s=>s.classList.remove('selected'));
  const btn=document.getElementById('toStep2Btn'); btn.disabled=true; btn.style.opacity='0.5';
});

function renderCourtsSelect() {
  document.getElementById('courtsSelectGrid').innerHTML=currentCourt.courts.map(c=>{
    const occ=currentCourt.bookedCourts.includes(c);
    return `<div class="court-select-item ${occ?'occupied':''}" onclick="${occ?'':`selectSubCourt(this,'${c}')`}"><div class="court-select-icon" style="font-size:1.5rem;">🏟</div><div class="court-select-name">${c}</div><div class="court-select-status">${occ?'Penuh':'Tersedia'}</div></div>`;
  }).join('');
}

function selectSubCourt(el,courtName) {
  document.querySelectorAll('.court-select-item').forEach(c=>c.classList.remove('selected'));
  el.classList.add('selected'); state.booking.selectedCourt=courtName;
  const btn=document.getElementById('toStep3Btn'); btn.disabled=false; btn.style.opacity='1';
}

function renderCoachSelect() {
  const list=document.getElementById('coachSelectList');
  const cc=coaches.filter(c=>(currentCourt.coaches||[]).includes(c.id));
  if(!cc.length){list.innerHTML='<p style="color:var(--gray-400);font-size:0.875rem;">Belum ada coach tersedia.</p>';return;}
  list.innerHTML=cc.map(c=>{
    const initials=c.name.split(' ').map(n=>n[0]).join('');
    const avatarHTML=c.photo?`<img src="${c.photo}" style="width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:top;flex-shrink:0;" onerror="this.style.display='none'"/>`:`<div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#15803d,#1e40af);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;flex-shrink:0;">${initials}</div>`;
    return `
    <div style="display:flex;align-items:center;gap:14px;padding:14px 16px;border:1px solid rgba(255,255,255,0.08);border-radius:var(--radius-md);cursor:pointer;transition:var(--transition);" id="csi${c.id}" onclick="selectCoachForBooking(${c.id},this)">
      ${avatarHTML}
      <div style="flex:1;"><div style="font-weight:700;font-size:0.95rem;">${c.name}</div><div style="font-size:0.75rem;color:var(--yellow-primary);margin-top:2px;">${c.speciality}</div></div>
      <div style="text-align:right;">
        <div style="font-size:1rem;font-weight:800;color:var(--yellow-light);white-space:nowrap;">${formatPrice(c.pricePerHour)}</div>
        <div style="font-size:0.68rem;color:var(--gray-400);">/jam</div>
        <div style="margin-top:4px;padding:2px 8px;background:${c.available?'rgba(34,197,94,0.1)':'rgba(239,68,68,0.1)'};border-radius:50px;font-size:0.65rem;color:${c.available?'var(--green-primary)':'#ef4444'};">${c.available?'Tersedia':'Penuh'}</div>
      </div>
    </div>`;
  }).join('');
}

function selectCoachForBooking(coachId,el) {
  document.querySelectorAll('[id^="csi"]').forEach(i=>{i.style.borderColor='rgba(255,255,255,0.08)';i.style.background='';});
  el.style.borderColor='var(--yellow-primary)'; el.style.background='rgba(234,179,8,0.06)';
  state.booking.coach=coaches.find(c=>c.id===coachId); bookingNext(4);
}
function skipCoach() { state.booking.coach=null; bookingNext(4); }

function renderBookingSummary() {
  const b=state.booking,cp=b.price||currentCourt.price,coachP=b.coach?b.coach.pricePerHour:0,total=cp+coachP;
  state.booking.total=total;
  document.getElementById('bookingSummaryBox').innerHTML=`
  <div style="font-weight:700;margin-bottom:12px;">Ringkasan Booking</div>
  <div class="booking-summary" style="margin-bottom:0;">
    <div class="summary-row"><span>Lapangan</span><span class="val">${currentCourt.name}</span></div>
    <div class="summary-row"><span>Court</span><span class="val">${b.selectedCourt}</span></div>
    <div class="summary-row"><span>Tanggal</span><span class="val">${new Date(b.date+'T00:00').toLocaleDateString('id-ID',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</span></div>
    <div class="summary-row"><span>Jam</span><span class="val">${b.timeSlot} - ${addHour(b.timeSlot)}</span></div>
    <div class="summary-row"><span>Biaya Lapangan</span><span class="val" style="white-space:nowrap;">${formatPrice(cp)}</span></div>
    ${b.coach?`<div class="summary-row"><span>Coach: ${b.coach.name}</span><span class="val" style="white-space:nowrap;">${formatPrice(coachP)}</span></div>`:''}
    <div class="summary-row total"><span>Total</span><span class="val" style="white-space:nowrap;">${formatPrice(total)}</span></div>
  </div>`;
}

function goToStep(n) {
  for(let i=1;i<=5;i++){
    const el=document.getElementById(`bookingStep${i}`); if(el) el.style.display=i===n?'block':'none';
    const c=document.getElementById(`step${i}`); if(!c) continue;
    if(i<n){c.className='step-circle done';c.textContent='✓';}
    else if(i===n){c.className='step-circle active';c.textContent=i; const l=c.nextElementSibling; if(l) l.className='step-label active';}
    else{c.className='step-circle';c.textContent=i; const l=c.nextElementSibling; if(l) l.className='step-label';}
  }
  for(let i=1;i<=4;i++){const ln=document.getElementById(`line${i}`); if(ln) ln.className=i<n?'step-line done':'step-line';}
  state.booking.step=n;
}

function bookingNext(step) {
  if(step===2){document.getElementById('selectedScheduleSummary').textContent=`${new Date(state.booking.date+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})} · ${state.booking.timeSlot} - ${addHour(state.booking.timeSlot)}`; renderCourtsSelect();}
  if(step===3){document.getElementById('selectedCourtSummary').textContent=`${currentCourt.name} · ${state.booking.selectedCourt}`; renderCoachSelect();}
  if(step===4) renderBookingSummary();
  goToStep(step);
}

function selectPayment(el,method) {
  document.querySelectorAll('#courtModal .payment-method').forEach(m=>m.classList.remove('selected'));
  el.classList.add('selected'); state.booking.paymentMethod=method;
  const btn=document.getElementById('payBtn'); btn.disabled=false; btn.style.opacity='1';
}

function processPayment() {
  if(!state.booking.paymentMethod) return;
  const btn=document.getElementById('payBtn'); btn.textContent='Memproses...'; btn.disabled=true;
  setTimeout(showBookingSuccess,1800);
}

function showBookingSuccess() {
  const b=state.booking,code='PDF'+Date.now().toString().slice(-6);
  document.getElementById('bookingConfirmBox').innerHTML=`
  <div style="font-size:0.78rem;color:var(--gray-400);margin-bottom:4px;">Kode Booking</div>
  <div style="font-size:1.4rem;font-weight:900;color:var(--green-light);letter-spacing:2px;margin-bottom:16px;">${code}</div>
  <div style="display:flex;flex-direction:column;gap:6px;">
    <div style="display:flex;justify-content:space-between;font-size:0.8rem;"><span style="color:var(--gray-400);">Lapangan</span><span style="font-weight:600;">${currentCourt.name}</span></div>
    <div style="display:flex;justify-content:space-between;font-size:0.8rem;"><span style="color:var(--gray-400);">Court</span><span style="font-weight:600;">${b.selectedCourt}</span></div>
    <div style="display:flex;justify-content:space-between;font-size:0.8rem;"><span style="color:var(--gray-400);">Jadwal</span><span style="font-weight:600;">${b.timeSlot} - ${addHour(b.timeSlot)}</span></div>
    ${b.coach?`<div style="display:flex;justify-content:space-between;font-size:0.8rem;"><span style="color:var(--gray-400);">Coach</span><span style="font-weight:600;">${b.coach.name}</span></div>`:''}
    <div style="display:flex;justify-content:space-between;font-size:0.8rem;"><span style="color:var(--gray-400);">Pembayaran</span><span style="font-weight:600;color:var(--green-light);white-space:nowrap;">${formatPrice(b.total)} via ${b.paymentMethod}</span></div>
  </div>`;
  goToStep(5); showToast('Booking berhasil! Cek email kamu!','success');
}

// =====================================================
// MARKETPLACE — B2B + Payment Flow
// =====================================================
function renderProducts(cat='semua') {
  const grid=document.getElementById('productsGrid');
  if(!grid) return;
  const list=cat==='semua'?products:products.filter(p=>p.category===cat);
  grid.innerHTML=list.map(p=>`
  <div class="product-card" onclick="openProductModal(${p.id})">
    <div style="position:relative;height:200px;overflow:hidden;background:var(--black-surface);">
      <img src="${p.photo}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.4s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" onerror="this.style.display='none';" />
      ${p.discount?`<div class="product-discount" style="position:absolute;top:12px;right:12px;">${p.discount}</div>`:''}
    </div>
    <div class="product-body">
      <div class="product-vendor" style="cursor:pointer;color:var(--blue-accent);" onclick="event.stopPropagation();window.open('${p.vendorLink}','_blank')">${p.vendor} →</div>
      <div class="product-name">${p.name}</div>
      <div class="product-rating"><span style="color:var(--yellow-primary);">★</span> ${p.rating} (${p.reviews})</div>
      <div class="product-footer">
        <div class="product-price">
          <div class="original">${formatPrice(p.originalPrice)}</div>
          <div class="current" style="white-space:nowrap;">${formatPrice(p.price)}</div>
        </div>
        <button class="btn-add-cart" onclick="event.stopPropagation();addToCart(${p.id})" title="Tambah ke keranjang">+</button>
      </div>
    </div>
  </div>`).join('');
}

function filterProducts(btn,cat) {
  document.querySelectorAll('#page-marketplace .filter-chip').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active'); renderProducts(cat);
}

function openProductModal(productId) {
  const p=products.find(x=>x.id===productId);
  if(!p) return;
  document.getElementById('productModalTitle').textContent=p.name;
  document.getElementById('productModalBody').innerHTML=`
  <div style="height:220px;overflow:hidden;border-radius:var(--radius-md);margin-bottom:20px;background:var(--black-surface);">
    <img src="${p.photo}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';" />
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
    <button onclick="window.open('${p.vendorLink}','_blank')" style="background:rgba(59,130,246,0.1);border:1px solid rgba(59,130,246,0.3);color:var(--blue-accent);padding:5px 14px;border-radius:50px;font-size:0.75rem;font-weight:700;cursor:pointer;">${p.vendor} · Kunjungi Toko →</button>
    ${p.discount?`<div style="padding:4px 14px;background:#ef4444;border-radius:50px;font-size:0.8rem;font-weight:800;">${p.discount}</div>`:''}
  </div>
  <div style="font-size:1.1rem;font-weight:700;margin-bottom:8px;">${p.name}</div>
  <p style="color:var(--gray-400);font-size:0.875rem;line-height:1.7;margin-bottom:20px;">${p.description}</p>
  <div style="padding:16px;background:rgba(255,255,255,0.03);border-radius:var(--radius-md);margin-bottom:20px;">
    <div style="font-size:0.78rem;color:var(--gray-400);text-decoration:line-through;margin-bottom:4px;">${formatPrice(p.originalPrice)}</div>
    <div style="font-size:1.5rem;font-weight:900;color:var(--green-light);white-space:nowrap;">${formatPrice(p.price)}</div>
    <div style="font-size:0.75rem;color:var(--gray-400);margin-top:4px;">Harga dari vendor · Gratis ongkir area Bekasi</div>
  </div>
  <div style="display:flex;gap:12px;">
    <button class="btn-secondary" style="flex:1;justify-content:center;" onclick="window.open('${p.vendorLink}','_blank')">Kunjungi Toko Vendor</button>
    <button class="btn-primary" style="flex:1;justify-content:center;" onclick="closeModal('productModal');openProductPayment(${p.id})">Beli Sekarang</button>
  </div>`;
  openModal('productModal');
}

function addToCart(productId) {
  const p=products.find(x=>x.id===productId);
  if(!p) return;
  state.cart.push(p); state.cartCount++;
  document.getElementById('cartCount').textContent=state.cartCount;
  showToast(`${p.name} ditambahkan ke keranjang!`,'success');
}

// =====================================================
// PRODUCT PAYMENT FLOW
// =====================================================
let currentProduct=null;

function openProductPayment(productId) {
  currentProduct=products.find(x=>x.id===productId);
  if(!currentProduct) return;
  state.productOrder={product:currentProduct,qty:1,paymentMethod:null};
  document.getElementById('productPayModalTitle').textContent=`Order · ${currentProduct.name}`;
  renderProductPayStep(1);
  openModal('productPayModal');
}

function renderProductPayStep(step) {
  const steps=['ppStep1','ppStep2','ppStep3'];
  steps.forEach((id,i)=>{ const el=document.getElementById(id); if(el) el.style.display=(i+1)===step?'block':'none'; });
  for(let i=1;i<=3;i++){
    const c=document.getElementById(`pps${i}`);
    if(!c) continue;
    if(i<step){c.className='step-circle done';c.textContent='✓';}
    else if(i===step){c.className='step-circle active';c.textContent=i;}
    else{c.className='step-circle';c.textContent=i;}
  }
  for(let i=1;i<=2;i++){const ln=document.getElementById(`ppline${i}`); if(ln) ln.className=i<step?'step-line done':'step-line';}
}

function ppGoToStep(step) {
  if(step===2) renderProductPaySummary();
  renderProductPayStep(step);
}

function renderProductPaySummary() {
  const p=currentProduct, qty=parseInt(document.getElementById('ppQty')?.value||1);
  state.productOrder.qty=qty;
  const total=p.price*qty;
  document.getElementById('ppSummaryBox').innerHTML=`
  <div style="font-weight:700;margin-bottom:12px;">Ringkasan Order</div>
  <div class="summary-row"><span>Produk</span><span class="val">${p.name}</span></div>
  <div class="summary-row"><span>Vendor</span><span class="val">${p.vendor}</span></div>
  <div class="summary-row"><span>Qty</span><span class="val">${qty} pcs</span></div>
  <div class="summary-row"><span>Alamat</span><span class="val">${document.getElementById('ppAddress')?.value||'-'}</span></div>
  <div class="summary-row total"><span>Total</span><span class="val" style="white-space:nowrap;">${formatPrice(total)}</span></div>`;
}

function selectPpPayment(el,method) {
  document.querySelectorAll('#ppStep2 .payment-method').forEach(m=>m.classList.remove('selected'));
  el.classList.add('selected'); state.productOrder.paymentMethod=method;
  const btn=document.getElementById('ppPayBtn'); if(btn){btn.disabled=false;btn.style.opacity='1';}
}

function processProductPayment() {
  const btn=document.getElementById('ppPayBtn'); btn.textContent='Memproses...'; btn.disabled=true;
  setTimeout(()=>{
    const code='ORD'+Date.now().toString().slice(-6), p=currentProduct;
    const total=p.price*state.productOrder.qty;
    document.getElementById('ppConfirmBox').innerHTML=`
    <div style="font-size:0.78rem;color:var(--gray-400);margin-bottom:4px;">Kode Order</div>
    <div style="font-size:1.3rem;font-weight:900;color:var(--green-light);letter-spacing:2px;margin-bottom:12px;">${code}</div>
    <div style="display:flex;flex-direction:column;gap:5px;font-size:0.8rem;">
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Produk</span><span style="font-weight:600;">${p.name}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Vendor</span><span style="font-weight:600;">${p.vendor}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Total</span><span style="font-weight:600;color:var(--green-light);white-space:nowrap;">${formatPrice(total)} via ${state.productOrder.paymentMethod}</span></div>
    </div>`;
    renderProductPayStep(3);
    showToast('Pesanan berhasil! Vendor akan menghubungimu.','success');
  },1800);
}

// =====================================================
// COACHES — with real photos
// =====================================================
function renderCoaches() {
  const grid=document.getElementById('coachesGrid');
  if(!grid) return;
  grid.innerHTML=coaches.map(c=>coachCardHTML(c)).join('');
}

function coachCardHTML(c) {
  const lc={'PRO':'var(--green-primary)','CERTIFIED':'var(--blue-accent)','MASTER':'var(--yellow-primary)'};
  const initials=c.name.split(' ').map(n=>n[0]).join('');
  const avatarHTML=c.photo
    ?`<img src="${c.photo}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;object-position:top;border:3px solid var(--yellow-primary);" onerror="this.style.display='none'"/>`
    :`<div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#15803d,#1e40af);display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:800;color:white;border:3px solid var(--yellow-primary);">${initials}</div>`;
  return `
  <div class="coach-card" onclick="openCoachPaymentModal(${c.id})">
    <div class="coach-header" style="display:flex;align-items:center;justify-content:center;padding:28px 24px 16px;">
      <div style="position:relative;display:inline-block;">
        ${avatarHTML}
        <div class="coach-badge-level" style="background:${lc[c.level]};color:${c.level==='MASTER'?'#000':'#fff'};">${c.level}</div>
      </div>
    </div>
    <div class="coach-body">
      <div class="coach-name">${c.name}</div>
      <div class="coach-speciality">${c.speciality}</div>
      <div class="coach-meta">
        <div class="coach-meta-item"><div class="meta-val">★ ${c.rating}</div><div class="meta-key">${c.reviews} Ulasan</div></div>
        <div class="coach-meta-item"><div class="meta-val">${c.experience}</div><div class="meta-key">Pengalaman</div></div>
        <div class="coach-meta-item"><div class="meta-val">${c.students}</div><div class="meta-key">Murid</div></div>
        <div class="coach-meta-item"><div class="meta-val" style="color:${c.available?'var(--green-primary)':'#ef4444'};">${c.available?'Aktif':'Penuh'}</div><div class="meta-key">Status</div></div>
      </div>
      <div class="coach-price">
        <div><div class="price" style="white-space:nowrap;">${formatPrice(c.pricePerHour)}</div><div class="per">/jam sesi</div></div>
        <button class="btn-book-coach" onclick="event.stopPropagation();openCoachPaymentModal(${c.id})">Book Coach</button>
      </div>
    </div>
  </div>`;
}

// =====================================================
// COACH PAYMENT MODAL
// =====================================================
let currentCoach=null, selectedCoachVenue=null;

function openCoachPaymentModal(coachId) {
  currentCoach=coaches.find(c=>c.id===coachId);
  if(!currentCoach) return;
  state.coachBooking={coach:currentCoach,date:null,timeSlot:null,duration:1,paymentMethod:null,total:0};
  const today=new Date().toISOString().split('T')[0];
  const initials=currentCoach.name.split(' ').map(n=>n[0]).join('');
  const avHTML=currentCoach.photo
    ?`<img src="${currentCoach.photo}" style="width:56px;height:56px;border-radius:50%;object-fit:cover;object-position:top;border:2px solid var(--yellow-primary);flex-shrink:0;" onerror="this.style.display='none'"/>`
    :`<div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#15803d,#1e40af);display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:800;color:white;border:2px solid var(--yellow-primary);flex-shrink:0;">${initials}</div>`;
  document.getElementById('coachModalTitle').textContent=`Book Coach · ${currentCoach.name}`;
  document.getElementById('coachModalBody').innerHTML=`
  <div style="display:flex;gap:16px;align-items:center;padding:16px;background:linear-gradient(135deg,#0f172a,#1e3a5f);border-radius:var(--radius-md);margin-bottom:24px;">
    ${avHTML}
    <div>
      <div style="font-weight:700;font-size:1rem;">${currentCoach.name}</div>
      <div style="font-size:0.78rem;color:var(--yellow-primary);margin-top:2px;">${currentCoach.speciality}</div>
      <div style="font-size:0.72rem;color:var(--gray-400);margin-top:4px;">★ ${currentCoach.rating} · ${currentCoach.level}</div>
    </div>
    <div style="margin-left:auto;text-align:right;">
      <div style="font-size:1.1rem;font-weight:800;color:var(--yellow-light);white-space:nowrap;">${formatPrice(currentCoach.pricePerHour)}</div>
      <div style="font-size:0.68rem;color:var(--gray-400);">/jam</div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:center;gap:0;margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:6px;"><div id="cstep1" class="step-circle active">1</div><span style="font-size:0.72rem;color:var(--green-light);">Jadwal</span></div>
    <div class="step-line" id="cline1"></div>
    <div style="display:flex;align-items:center;gap:6px;"><div id="cstep2" class="step-circle">2</div><span style="font-size:0.72rem;color:var(--gray-400);">Lapangan</span></div>
    <div class="step-line" id="cline2"></div>
    <div style="display:flex;align-items:center;gap:6px;"><div id="cstep3" class="step-circle">3</div><span style="font-size:0.72rem;color:var(--gray-400);">Bayar</span></div>
    <div class="step-line" id="cline3"></div>
    <div style="display:flex;align-items:center;gap:6px;"><div id="cstep4" class="step-circle">4</div><span style="font-size:0.72rem;color:var(--gray-400);">Selesai</span></div>
  </div>
  <div id="coachStep1">
    <div class="form-group"><label class="form-label">Pilih Tanggal</label><input type="date" class="form-input" id="coachDate" min="${today}" value="${today}" onchange="state.coachBooking.date=this.value" /></div>
    <div class="form-group"><label class="form-label">Pilih Jam Sesi</label><div class="time-slots-grid" id="coachTimeSlotsGrid"></div></div>
    <div class="form-group"><label class="form-label">Durasi Sesi</label>
      <select class="form-select" id="coachDuration" onchange="state.coachBooking.duration=parseInt(this.value)">
        <option value="1">1 Jam · ${formatPrice(currentCoach.pricePerHour)}</option>
        <option value="2">2 Jam · ${formatPrice(currentCoach.pricePerHour*2)}</option>
        <option value="3">3 Jam · ${formatPrice(currentCoach.pricePerHour*3)}</option>
      </select>
    </div>
    <div style="display:flex;justify-content:flex-end;"><button class="btn-primary" id="coachToStep2" onclick="coachGoToStep(2)" disabled style="opacity:0.5;">Pilih Lapangan →</button></div>
  </div>
  <div id="coachStep2" style="display:none;">
    <label class="form-label">Pilih Lapangan Sesi</label>
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;" id="coachVenueList">
      ${courts.filter(c=>c.available).map(c=>`
      <div style="display:flex;align-items:center;gap:14px;padding:12px 16px;border:1px solid rgba(255,255,255,0.08);border-radius:var(--radius-md);cursor:pointer;" id="coachVenue${c.id}" onclick="selectCoachVenue(${c.id},this)">
        <img src="${c.photo}" style="width:52px;height:44px;object-fit:cover;border-radius:8px;flex-shrink:0;" onerror="this.style.display='none'"/>
        <div style="flex:1;"><div style="font-weight:700;font-size:0.88rem;">${c.name}</div><div style="font-size:0.72rem;color:var(--gray-400);">📍 ${c.area}</div></div>
        <div style="font-size:0.78rem;color:var(--green-light);font-weight:700;white-space:nowrap;">${formatPrice(c.price)}/jam</div>
      </div>`).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;">
      <button class="btn-secondary" onclick="coachGoToStep(1)">Kembali</button>
      <button class="btn-primary" id="coachToStep3" onclick="coachGoToStep(3)" disabled style="opacity:0.5;">Lanjut Bayar →</button>
    </div>
  </div>
    <div id="coachSummaryBox" class="booking-summary" style="margin-bottom:20px;"></div>
    <label class="form-label">Metode Pembayaran</label>
    ${paymentMethodsHTML('selectCoachPayment')}
    <div style="margin-top:20px;display:flex;justify-content:space-between;">
      <button class="btn-secondary" onclick="coachGoToStep(2)">Kembali</button>
      <button class="btn-primary" id="coachPayBtn" onclick="processCoachPayment()" disabled style="opacity:0.5;">Bayar Sekarang</button>
    </div>
  </div>
  <div id="coachStep4" style="display:none;">
    <div class="success-state">
      <div class="success-icon-check"></div>
      <div class="success-title">Booking Coach Berhasil!</div>
      <p class="success-desc">Coach <strong>${currentCoach.name}</strong> siap melatihmu. Cek email untuk konfirmasi.</p>
      <div id="coachConfirmBox" style="margin-top:20px;padding:16px;background:rgba(34,197,94,0.06);border:1px solid rgba(34,197,94,0.15);border-radius:var(--radius-md);text-align:left;"></div>
      <button class="btn-primary" style="margin-top:20px;" onclick="closeModal('coachModal')">Selesai</button>
    </div>
  </div>`;
  renderCoachTimeSlots(); openModal('coachModal');
}

function renderCoachTimeSlots() {
  const slots=['07:00','08:00','09:00','10:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00'];
  const grid=document.getElementById('coachTimeSlotsGrid');
  if(!grid) return;
  grid.innerHTML=slots.map(s=>`<div class="time-slot" onclick="selectCoachTimeSlot(this,'${s}')" data-slot="${s}"><div>${s}</div><div class="time-slot-label">Tersedia</div></div>`).join('');
}

function selectCoachTimeSlot(el,slot) {
  document.querySelectorAll('#coachTimeSlotsGrid .time-slot').forEach(s=>s.classList.remove('selected'));
  el.classList.add('selected'); state.coachBooking.timeSlot=slot;
  const btn=document.getElementById('coachToStep2'); if(btn){btn.disabled=false;btn.style.opacity='1';}
}

function selectCoachVenue(courtId,el) {
  document.querySelectorAll('[id^="coachVenue"]').forEach(i=>{i.style.borderColor='rgba(255,255,255,0.08)';i.style.background='';});
  el.style.borderColor='var(--green-primary)'; el.style.background='rgba(34,197,94,0.06)';
  selectedCoachVenue=courts.find(c=>c.id===courtId);
  const btn=document.getElementById('coachToStep3'); if(btn){btn.disabled=false;btn.style.opacity='1';}
}

function coachGoToStep(step) {
  ['coachStep1','coachStep2','coachStep3','coachStep4'].forEach((id,i)=>{const el=document.getElementById(id); if(el) el.style.display=(i+1)===step?'block':'none';});
  for(let i=1;i<=4;i++){const c=document.getElementById(`cstep${i}`); if(!c) continue; if(i<step){c.className='step-circle done';c.textContent='✓';} else if(i===step){c.className='step-circle active';c.textContent=i;} else{c.className='step-circle';c.textContent=i;}}
  for(let i=1;i<=3;i++){const ln=document.getElementById(`cline${i}`); if(ln) ln.className=i<step?'step-line done':'step-line';}
  if(step===3) renderCoachSummary();
}

function renderCoachSummary() {
  const dur=parseInt(document.getElementById('coachDuration')?.value||1), total=currentCoach.pricePerHour*dur;
  state.coachBooking.total=total; state.coachBooking.duration=dur;
  document.getElementById('coachSummaryBox').innerHTML=`
  <div style="font-weight:700;margin-bottom:10px;">Ringkasan</div>
  <div class="summary-row"><span>Coach</span><span class="val">${currentCoach.name}</span></div>
  <div class="summary-row"><span>Lapangan</span><span class="val">${selectedCoachVenue?.name||'-'}</span></div>
  <div class="summary-row"><span>Jadwal</span><span class="val">${document.getElementById('coachDate')?.value||'-'} · ${state.coachBooking.timeSlot||'-'}</span></div>
  <div class="summary-row"><span>Durasi</span><span class="val">${dur} Jam</span></div>
  <div class="summary-row total"><span>Total</span><span class="val" style="white-space:nowrap;">${formatPrice(total)}</span></div>`;
}

function selectCoachPayment(el,method) {
  document.querySelectorAll('#coachStep3 .payment-method').forEach(m=>m.classList.remove('selected'));
  el.classList.add('selected'); state.coachBooking.paymentMethod=method;
  const btn=document.getElementById('coachPayBtn'); if(btn){btn.disabled=false;btn.style.opacity='1';}
}

function processCoachPayment() {
  const btn=document.getElementById('coachPayBtn'); btn.textContent='Memproses...'; btn.disabled=true;
  setTimeout(()=>{
    const code='PCH'+Date.now().toString().slice(-6), cb=state.coachBooking;
    document.getElementById('coachConfirmBox').innerHTML=`
    <div style="font-size:0.78rem;color:var(--gray-400);margin-bottom:4px;">Kode Booking</div>
    <div style="font-size:1.3rem;font-weight:900;color:var(--green-light);letter-spacing:2px;margin-bottom:12px;">${code}</div>
    <div style="display:flex;flex-direction:column;gap:6px;font-size:0.8rem;">
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Coach</span><span style="font-weight:600;">${currentCoach.name}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Lapangan</span><span style="font-weight:600;">${selectedCoachVenue?.name||'-'}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Jadwal</span><span style="font-weight:600;">${cb.timeSlot} · ${cb.duration} Jam</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Total</span><span style="font-weight:600;color:var(--green-light);white-space:nowrap;">${formatPrice(cb.total)} via ${cb.paymentMethod}</span></div>
    </div>`;
    coachGoToStep(4); showToast('Booking coach berhasil!','success');
  },1800);
}

// =====================================================
// CONTENT PAGE — auto show both sections
// =====================================================
function initContentPage() {
  renderSelebgrams();
  renderTeamPackages();
}

// =====================================================
// SELEBGRAMS — real photos + request system
// =====================================================
function renderSelebgrams() {
  const grid=document.getElementById('selebsGrid');
  if(!grid) return;
  grid.innerHTML=selebgrams.map(s=>`
  <div class="seleb-card" onclick="openSelebBooking(${s.id})">
    <div style="width:100%;height:220px;overflow:hidden;border-radius:var(--radius-md);margin-bottom:16px;position:relative;">
      <img src="${s.photo}" alt="${s.name}" style="width:100%;height:100%;object-fit:cover;object-position:top;transition:transform 0.4s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" onerror="this.style.display='none'" />
      ${s.verified?'<div style="position:absolute;top:10px;right:10px;background:rgba(0,0,0,0.75);border-radius:50px;padding:3px 10px;font-size:0.65rem;color:#60a5fa;font-weight:700;">✓ Verified</div>':''}
    </div>
    <div class="seleb-name">${s.name}</div>
    <div style="font-size:0.75rem;color:var(--blue-accent);margin-bottom:4px;">${s.handle}</div>
    <div style="font-size:0.7rem;color:var(--gray-400);margin-bottom:8px;">${s.followers} Followers</div>
    <div style="font-size:0.7rem;color:var(--gray-400);margin-bottom:12px;">${s.niche}</div>
    <div style="font-size:1.1rem;font-weight:800;margin-bottom:14px;white-space:nowrap;">${formatPrice(s.price)}/konten</div>
    <button class="btn-primary" style="width:100%;justify-content:center;font-size:0.85rem;padding:10px 16px;" onclick="event.stopPropagation();openSelebBooking(${s.id})">Pilih Kreator</button>
  </div>`).join('');
}

function openSelebBooking(selebId) {
  const s=selebgrams.find(x=>x.id===selebId);
  if(!s) return;
  state.contentBooking={type:'selebgram',seleb:s,paymentMethod:null};
  document.getElementById('selebModalTitle').textContent=`Promo dengan ${s.name}`;
  const today=new Date().toISOString().split('T')[0];
  const avHTML=`<img src="${s.photo}" style="width:56px;height:56px;border-radius:50%;object-fit:cover;object-position:top;border:2px solid var(--blue-accent);flex-shrink:0;" onerror="this.style.display='none'"/>`;
  document.getElementById('selebModalBody').innerHTML=`
  <div style="display:flex;gap:14px;align-items:center;padding:14px;background:rgba(59,130,246,0.06);border:1px solid rgba(59,130,246,0.15);border-radius:var(--radius-md);margin-bottom:20px;">
    ${avHTML}
    <div>
      <div style="font-weight:700;font-size:1rem;">${s.name} <span style="font-size:0.7rem;color:var(--blue-accent);">✓ Verified</span></div>
      <div style="font-size:0.75rem;color:var(--gray-400);">${s.handle} · ${s.followers} Followers</div>
      <div style="font-size:0.7rem;color:var(--gray-400);">${s.niche}</div>
    </div>
    <div style="margin-left:auto;text-align:right;">
      <div style="font-size:1.1rem;font-weight:900;white-space:nowrap;">${formatPrice(s.price)}</div>
      <div style="font-size:0.68rem;color:var(--gray-400);">per konten</div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:center;gap:0;margin-bottom:20px;">
    <div style="display:flex;align-items:center;gap:6px;"><div id="cnt1" class="step-circle active">1</div><span style="font-size:0.72rem;color:var(--green-light);">Detail</span></div>
    <div class="step-line" id="cntLine1"></div>
    <div style="display:flex;align-items:center;gap:6px;"><div id="cnt2" class="step-circle">2</div><span style="font-size:0.72rem;color:var(--gray-400);">Bayar</span></div>
    <div class="step-line" id="cntLine2"></div>
    <div style="display:flex;align-items:center;gap:6px;"><div id="cnt3" class="step-circle">3</div><span style="font-size:0.72rem;color:var(--gray-400);">Selesai</span></div>
  </div>
  <div id="contentStep1">
    <div class="form-group"><label class="form-label">Nama Bisnis / Lapangan</label><input type="text" class="form-input" id="promoBusinessName" placeholder="Contoh: Padelify Metropolitan Mall" /></div>
    <div class="form-group"><label class="form-label">Jenis Konten</label>
      <select class="form-select" id="promoContentType">
        <option value="feed">Feed Post Instagram</option>
        <option value="story">Instagram Story (3 slide)</option>
        <option value="reels">Reels 30-60 detik</option>
        <option value="tiktok">TikTok Video</option>
        <option value="paket">Paket Lengkap (Feed + Story + Reels)</option>
      </select>
    </div>
    <div class="form-group"><label class="form-label">Tanggal Posting</label><input type="date" class="form-input" id="promoDate" min="${today}" /></div>
    <div class="form-group"><label class="form-label">Brief / Konsep Konten</label><textarea class="form-textarea" id="promoBrief" placeholder="Ceritakan produk dan angle konten yang diinginkan..."></textarea></div>
    <div style="display:flex;justify-content:flex-end;"><button class="btn-primary" onclick="contentGoToStep(2)">Lanjut ke Pembayaran →</button></div>
  </div>
  <div id="contentStep2" style="display:none;">
    <div class="booking-summary" style="margin-bottom:20px;" id="contentSummaryBox"></div>
    <label class="form-label">Metode Pembayaran</label>
    ${paymentMethodsHTML('selectContentPayment')}
    <div style="margin-top:20px;display:flex;justify-content:space-between;">
      <button class="btn-secondary" onclick="contentGoToStep(1)">Kembali</button>
      <button class="btn-primary" id="contentPayBtn" onclick="processContentPayment()" disabled style="opacity:0.5;">Konfirmasi & Bayar</button>
    </div>
  </div>
  <div id="contentStep3" style="display:none;">
    <div class="success-state">
      <div class="success-icon-check"></div>
      <div class="success-title">Request Berhasil!</div>
      <p class="success-desc">Tim Padelify akan menghubungi <strong>${s.name}</strong> dan mengirim konfirmasi ke emailmu dalam 24 jam.</p>
      <div id="contentConfirmBox" style="margin-top:20px;padding:16px;background:rgba(34,197,94,0.06);border:1px solid rgba(34,197,94,0.15);border-radius:var(--radius-md);text-align:left;"></div>
      <button class="btn-primary" style="margin-top:20px;" onclick="closeModal('selebModal')">Selesai</button>
    </div>
  </div>`;
  openModal('selebModal');
}

function contentGoToStep(step) {
  ['contentStep1','contentStep2','contentStep3'].forEach((id,i)=>{ const el=document.getElementById(id); if(el) el.style.display=(i+1)===step?'block':'none'; });
  for(let i=1;i<=3;i++){const c=document.getElementById(`cnt${i}`); if(!c) continue; if(i<step){c.className='step-circle done';c.textContent='✓';} else if(i===step){c.className='step-circle active';c.textContent=i;} else{c.className='step-circle';c.textContent=i;}}
  for(let i=1;i<=2;i++){const ln=document.getElementById(`cntLine${i}`); if(ln) ln.className=i<step?'step-line done':'step-line';}
  if(step===2) renderContentSummary();
}

function renderContentSummary() {
  const s=state.contentBooking.seleb, busName=document.getElementById('promoBusinessName')?.value||'-';
  const ct=document.getElementById('promoContentType'); const ctText=ct?ct.options[ct.selectedIndex]?.text:'-';
  document.getElementById('contentSummaryBox').innerHTML=`
  <div style="font-weight:700;margin-bottom:10px;">Ringkasan Order</div>
  <div class="summary-row"><span>Kreator</span><span class="val">${s.name}</span></div>
  <div class="summary-row"><span>Bisnis</span><span class="val">${busName}</span></div>
  <div class="summary-row"><span>Jenis Konten</span><span class="val">${ctText}</span></div>
  <div class="summary-row total"><span>Total</span><span class="val" style="white-space:nowrap;">${formatPrice(s.price)}</span></div>`;
}

function selectContentPayment(el,method) {
  document.querySelectorAll('#contentStep2 .payment-method').forEach(m=>m.classList.remove('selected'));
  el.classList.add('selected'); state.contentBooking.paymentMethod=method;
  const btn=document.getElementById('contentPayBtn'); if(btn){btn.disabled=false;btn.style.opacity='1';}
}

function processContentPayment() {
  const btn=document.getElementById('contentPayBtn'); btn.textContent='Memproses...'; btn.disabled=true;
  setTimeout(()=>{
    const code='CNT'+Date.now().toString().slice(-6), s=state.contentBooking.seleb;
    document.getElementById('contentConfirmBox').innerHTML=`
    <div style="font-size:0.78rem;color:var(--gray-400);margin-bottom:4px;">Kode Order</div>
    <div style="font-size:1.2rem;font-weight:900;color:var(--green-light);letter-spacing:2px;margin-bottom:12px;">${code}</div>
    <div style="display:flex;flex-direction:column;gap:5px;font-size:0.8rem;">
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Kreator</span><span style="font-weight:600;">${s.name}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Total</span><span style="font-weight:600;color:var(--green-light);white-space:nowrap;">${formatPrice(s.price)} via ${state.contentBooking.paymentMethod}</span></div>
    </div>`;
    contentGoToStep(3); showToast('Pembayaran berhasil! Request dikirim ke kreator.','success');
  },1800);
}

// =====================================================
// SELEBGRAM REQUEST SYSTEM
// =====================================================
function openRequestModal() {
  document.getElementById('requestStep1')&&(document.getElementById('requestStep1').style.display='block');
  document.getElementById('requestStep2')&&(document.getElementById('requestStep2').style.display='none');
  openModal('requestModal');
}

function submitRequest() {
  const name=document.getElementById('requestSelebName')?.value?.trim();
  const type=document.getElementById('requestContentType')?.value;
  const budget=document.getElementById('requestBudget')?.value?.trim();
  if(!name||!type){showToast('Lengkapi nama selebgram dan jenis konten terlebih dahulu.','error');return;}
  const step1=document.getElementById('requestStep1'), step2=document.getElementById('requestStep2');
  if(step1) step1.style.display='none';
  if(step2){
    step2.style.display='block';
    const code='REQ'+Date.now().toString().slice(-6);
    document.getElementById('requestConfirmBox').innerHTML=`
    <div style="font-size:0.78rem;color:var(--gray-400);margin-bottom:4px;">Kode Request</div>
    <div style="font-size:1.2rem;font-weight:900;color:var(--green-light);letter-spacing:2px;margin-bottom:12px;">${code}</div>
    <div style="display:flex;flex-direction:column;gap:5px;font-size:0.8rem;">
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Selebgram</span><span style="font-weight:600;">${name}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Jenis Konten</span><span style="font-weight:600;">${type}</span></div>
      ${budget?`<div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Budget</span><span style="font-weight:600;">${budget}</span></div>`:''}
    </div>`;
  }
  showToast('Request selebgram berhasil dikirim!','success');
}

// =====================================================
// TIM KONTEN — 4 people with full payment flow
// =====================================================
function renderTeamPackages() {
  const grid=document.getElementById('teamPackagesGrid');
  if(!grid) return;
  grid.innerHTML=timKonten.map(person=>`
  <div class="seleb-card" style="text-align:center;">
    <div style="width:100%;height:220px;overflow:hidden;border-radius:var(--radius-md);margin-bottom:16px;">
      <img src="${person.photo}" alt="${person.name}" style="width:100%;height:100%;object-fit:cover;object-position:top;transition:transform 0.4s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" onerror="this.style.display='none'" />
    </div>
    <div class="seleb-name">${person.name}</div>
    <div style="font-size:0.78rem;color:var(--blue-accent);margin-bottom:4px;font-weight:600;">${person.role}</div>
    <div style="font-size:0.7rem;color:var(--gray-400);margin-bottom:6px;">${person.speciality}</div>
    <div style="font-size:0.78rem;color:var(--yellow-primary);margin-bottom:16px;">★ ${person.rating} · ${person.projects} Proyek</div>
    <button class="btn-primary" style="width:100%;justify-content:center;font-size:0.85rem;padding:10px 16px;" onclick="openTimKontenModal(${person.id})">Book Tim Konten</button>
  </div>`).join('');
}

let currentTimKonten=null, selectedTkPkg=null, selectedTkPrice=0, selectedTkPayment=null;

function openTimKontenModal(personId) {
  currentTimKonten=timKonten.find(p=>p.id===personId);
  if(!currentTimKonten) return;
  const today=new Date().toISOString().split('T')[0];
  document.getElementById('timKontenModalTitle').textContent=`Book Tim Konten · ${currentTimKonten.name}`;
  document.getElementById('timKontenModalBody').innerHTML=`
  <div style="display:flex;gap:16px;align-items:center;padding:14px;background:linear-gradient(135deg,#0f172a,#1e3a5f);border-radius:var(--radius-md);margin-bottom:24px;">
    <img src="${currentTimKonten.photo}" alt="${currentTimKonten.name}" style="width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:top;border:2px solid var(--blue-accent);flex-shrink:0;" onerror="this.style.display='none'"/>
    <div>
      <div style="font-weight:700;font-size:1rem;">${currentTimKonten.name}</div>
      <div style="font-size:0.78rem;color:var(--blue-accent);margin-top:2px;">${currentTimKonten.role}</div>
      <div style="font-size:0.72rem;color:var(--gray-400);margin-top:3px;">${currentTimKonten.speciality} · ★ ${currentTimKonten.rating}</div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:center;gap:0;margin-bottom:24px;">
    <div style="display:flex;align-items:center;gap:6px;"><div id="tks1" class="step-circle active">1</div><span style="font-size:0.72rem;color:var(--green-light);">Paket & Brief</span></div>
    <div class="step-line" id="tkline1"></div>
    <div style="display:flex;align-items:center;gap:6px;"><div id="tks2" class="step-circle">2</div><span style="font-size:0.72rem;color:var(--gray-400);">Pembayaran</span></div>
    <div class="step-line" id="tkline2"></div>
    <div style="display:flex;align-items:center;gap:6px;"><div id="tks3" class="step-circle">3</div><span style="font-size:0.72rem;color:var(--gray-400);">Selesai</span></div>
  </div>
  <div id="tkStep1">
    <div class="form-group">
      <label class="form-label">Pilih Paket Konten</label>
      ${teamPackages.map((pkg,i)=>`
      <div style="display:flex;align-items:center;gap:14px;padding:14px 16px;border:1px solid rgba(255,255,255,0.08);border-radius:var(--radius-md);cursor:pointer;margin-bottom:10px;transition:var(--transition);" id="tkPkg${i}" onclick="selectTkPkg(${i},this,${pkg.price})">
        <div style="font-size:1.6rem;">${pkg.icon}</div>
        <div style="flex:1;"><div style="font-weight:700;font-size:0.9rem;">${pkg.title}</div><div style="font-size:0.72rem;color:var(--gray-400);margin-top:2px;">${pkg.sub}</div></div>
        <div style="font-size:1rem;font-weight:800;color:var(--green-light);white-space:nowrap;">${formatPrice(pkg.price)}</div>
      </div>`).join('')}
    </div>
    <div class="form-group"><label class="form-label">Nama Bisnis / Lapangan</label><input type="text" class="form-input" id="tkBusinessName" placeholder="Contoh: Padelify Metropolitan Mall" /></div>
    <div class="form-group"><label class="form-label">Tanggal Produksi</label><input type="date" class="form-input" id="tkDate" min="${today}" /></div>
    <div class="form-group"><label class="form-label">Brief / Konsep Konten</label><textarea class="form-textarea" id="tkBrief" placeholder="Ceritakan konsep konten yang kamu inginkan..."></textarea></div>
    <div style="display:flex;justify-content:flex-end;"><button class="btn-primary" id="tkToStep2" onclick="tkGoToStep(2)" disabled style="opacity:0.5;">Lanjut ke Pembayaran →</button></div>
  </div>
  <div id="tkStep2" style="display:none;">
    <div class="booking-summary" style="margin-bottom:20px;" id="tkSummaryBox"></div>
    <label class="form-label">Metode Pembayaran</label>
    ${paymentMethodsHTML('selectTkPaymentMethod')}
    <div style="margin-top:20px;display:flex;justify-content:space-between;">
      <button class="btn-secondary" onclick="tkGoToStep(1)">Kembali</button>
      <button class="btn-primary" id="tkPayBtn" onclick="processTkPayment()" disabled style="opacity:0.5;">Konfirmasi & Bayar</button>
    </div>
  </div>
  <div id="tkStep3" style="display:none;">
    <div class="success-state">
      <div class="success-icon-check"></div>
      <div class="success-title">Order Berhasil!</div>
      <p class="success-desc">Tim konten Padelify siap bekerja! Konfirmasi dikirim ke email dalam 24 jam.</p>
      <div id="tkConfirmBox" style="margin-top:20px;padding:16px;background:rgba(34,197,94,0.06);border:1px solid rgba(34,197,94,0.15);border-radius:var(--radius-md);text-align:left;"></div>
      <button class="btn-primary" style="margin-top:20px;" onclick="closeModal('timKontenModal')">Selesai</button>
    </div>
  </div>`;
  selectedTkPkg=null; selectedTkPrice=0; selectedTkPayment=null;
  openModal('timKontenModal');
}

function selectTkPkg(idx,el,price) {
  document.querySelectorAll('[id^="tkPkg"]').forEach(i=>{i.style.borderColor='rgba(255,255,255,0.08)';i.style.background='';});
  el.style.borderColor='var(--blue-accent)'; el.style.background='rgba(59,130,246,0.06)';
  selectedTkPkg=teamPackages[idx]; selectedTkPrice=price;
  const btn=document.getElementById('tkToStep2'); if(btn){btn.disabled=false;btn.style.opacity='1';}
}

function tkGoToStep(step) {
  ['tkStep1','tkStep2','tkStep3'].forEach((id,i)=>{ const el=document.getElementById(id); if(el) el.style.display=(i+1)===step?'block':'none'; });
  for(let i=1;i<=3;i++){const c=document.getElementById(`tks${i}`); if(!c) continue; if(i<step){c.className='step-circle done';c.textContent='✓';} else if(i===step){c.className='step-circle active';c.textContent=i;} else{c.className='step-circle';c.textContent=i;}}
  for(let i=1;i<=2;i++){const ln=document.getElementById(`tkline${i}`); if(ln) ln.className=i<step?'step-line done':'step-line';}
  if(step===2) renderTkSummary();
}

function renderTkSummary() {
  const busName=document.getElementById('tkBusinessName')?.value||'-';
  document.getElementById('tkSummaryBox').innerHTML=`
  <div style="font-weight:700;margin-bottom:10px;">Ringkasan Order</div>
  <div class="summary-row"><span>Kreator</span><span class="val">${currentTimKonten.name}</span></div>
  <div class="summary-row"><span>Paket</span><span class="val">${selectedTkPkg?.title||'-'}</span></div>
  <div class="summary-row"><span>Bisnis</span><span class="val">${busName}</span></div>
  <div class="summary-row total"><span>Total</span><span class="val" style="white-space:nowrap;">${formatPrice(selectedTkPrice)}</span></div>`;
}

function selectTkPaymentMethod(el,method) {
  document.querySelectorAll('#tkStep2 .payment-method').forEach(m=>m.classList.remove('selected'));
  el.classList.add('selected'); selectedTkPayment=method;
  const btn=document.getElementById('tkPayBtn'); if(btn){btn.disabled=false;btn.style.opacity='1';}
}

function processTkPayment() {
  const btn=document.getElementById('tkPayBtn'); btn.textContent='Memproses...'; btn.disabled=true;
  setTimeout(()=>{
    const code='TKC'+Date.now().toString().slice(-6);
    document.getElementById('tkConfirmBox').innerHTML=`
    <div style="font-size:0.78rem;color:var(--gray-400);margin-bottom:4px;">Kode Order</div>
    <div style="font-size:1.2rem;font-weight:900;color:var(--green-light);letter-spacing:2px;margin-bottom:12px;">${code}</div>
    <div style="display:flex;flex-direction:column;gap:5px;font-size:0.8rem;">
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Kreator</span><span style="font-weight:600;">${currentTimKonten.name}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Paket</span><span style="font-weight:600;">${selectedTkPkg?.title||'-'}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray-400);">Total</span><span style="font-weight:600;color:var(--green-light);white-space:nowrap;">${formatPrice(selectedTkPrice)} via ${selectedTkPayment}</span></div>
    </div>`;
    tkGoToStep(3); showToast('Order tim konten berhasil!','success');
  },1800);
}

// =====================================================
// TUTORIALS — with YouTube embed
// =====================================================
function renderTutorials(level) {
  const list=tutorials[level]||[];
  const grid=document.getElementById(`${level}Tutorials`);
  if(!grid) return;
  const lbl={basic:'Basic',intermediate:'Intermediate',advanced:'Advanced'}[level];
  grid.innerHTML=list.map(t=>`
  <div class="tutorial-card" onclick="openTutorialModal(${t.id})">
    <div class="tutorial-thumb" style="position:relative;height:160px;overflow:hidden;background:var(--black-surface);">
      <img src="${t.photo}" alt="${t.title}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.parentElement.style.background='var(--black-card)';this.style.display='none';" />
      <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.5) 0%,transparent 50%);"></div>
      <div class="tutorial-play" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);"><div class="play-icon">▶</div></div>
      ${!t.free?'<div class="tutorial-locked" style="position:absolute;top:10px;right:10px;">Premium</div>':''}
      ${t.youtube?'<div style="position:absolute;bottom:8px;right:8px;background:rgba(255,0,0,0.85);border-radius:4px;padding:2px 8px;font-size:0.65rem;font-weight:700;">YouTube</div>':''}
    </div>
    <div class="tutorial-body">
      <div class="tutorial-level ${t.level}">${lbl}</div>
      <div class="tutorial-title">${t.title}</div>
      <div class="tutorial-duration">${t.duration} · ${t.free?'Gratis':'Premium'}</div>
    </div>
  </div>`).join('');
}

function showTutorialLevel(level,btn) {
  ['basic','intermediate','advanced'].forEach(l=>{
    const el=document.getElementById(`tutorial${l.charAt(0).toUpperCase()+l.slice(1)}Content`);
    if(el) el.style.display=l===level?'block':'none';
  });
  document.querySelectorAll('.tutorial-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderTutorials(level);
}

function openTutorialModal(tutId) {
  const all=[...tutorials.basic,...tutorials.intermediate,...tutorials.advanced];
  const t=all.find(x=>x.id===tutId);
  if(!t) return;
  document.getElementById('tutorialModalTitle').textContent=t.title;
  if(t.free) {
    const ytId = t.youtube ? t.youtube.replace('https://www.youtube.com/embed/','').split('?')[0] : null;
    const ytUrl = ytId ? `https://youtu.be/${ytId}` : null;
    const thumbUrl = ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : t.photo;
    const videoHTML = t.youtube
      ? `<div style="position:relative;width:100%;border-radius:var(--radius-md);overflow:hidden;margin-bottom:16px;cursor:pointer;background:#000;box-shadow:0 8px 32px rgba(255,0,0,0.2);" onclick="window.open('${ytUrl}','_blank')">
          <img src="${thumbUrl}" alt="${t.title}" style="width:100%;display:block;min-height:180px;object-fit:cover;" onerror="this.src='${t.photo}'" />
          <div style="position:absolute;inset:0;background:rgba(0,0,0,0.3);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;transition:background 0.2s;" onmouseover="this.style.background='rgba(0,0,0,0.12)'" onmouseout="this.style.background='rgba(0,0,0,0.3)'">
            <div style="width:64px;height:44px;background:#FF0000;border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(255,0,0,0.6);">
              <div style="width:0;height:0;border-top:10px solid transparent;border-bottom:10px solid transparent;border-left:18px solid #fff;margin-left:4px;"></div>
            </div>
            <span style="background:rgba(0,0,0,0.65);border-radius:50px;padding:5px 16px;font-size:0.72rem;color:#fff;font-weight:600;">Klik untuk tonton di YouTube</span>
          </div>
        </div>
        <button class="btn-secondary" style="width:100%;justify-content:center;margin-bottom:16px;" onclick="window.open('${ytUrl}','_blank')">
          <span style="background:#FF0000;border-radius:4px;padding:1px 8px;font-size:0.68rem;font-weight:800;margin-right:6px;">▶ YT</span>
          Buka Video di YouTube
        </button>`
      : `<div style="height:190px;overflow:hidden;border-radius:var(--radius-md);margin-bottom:16px;background:rgba(0,0,0,0.4);position:relative;">
          <img src="${t.photo}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'"/>
        </div>`;
    document.getElementById('tutorialModalBody').innerHTML=`
    ${videoHTML}
    <div style="font-size:1.05rem;font-weight:700;margin-bottom:4px;">${t.title}</div>
    <div style="color:var(--gray-400);font-size:0.8rem;margin-bottom:20px;">${t.duration} · Gratis</div>
    <button class="btn-primary" style="width:100%;justify-content:center;" onclick="showToast('Selamat belajar padel!','success');closeModal('tutorialModal')">Selesai Menonton</button>`;
  } else {
    document.getElementById('tutorialModalBody').innerHTML=`
    <div style="height:200px;overflow:hidden;border-radius:var(--radius-md);margin-bottom:20px;position:relative;">
      <img src="${t.photo}" style="width:100%;height:100%;object-fit:cover;filter:blur(4px) brightness(0.4);" onerror="this.style.display='none'"/>
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:2.5rem;">🔒</div>
    </div>
    <div style="font-size:1.05rem;font-weight:700;margin-bottom:6px;">${t.title}</div>
    <div style="color:var(--gray-400);font-size:0.8rem;margin-bottom:20px;">${t.duration} · Khusus Premium</div>
    <div style="background:rgba(234,179,8,0.06);border:1px solid rgba(234,179,8,0.2);border-radius:var(--radius-md);padding:20px;margin-bottom:20px;text-align:center;">
      <div style="font-size:1rem;font-weight:700;margin-bottom:8px;color:var(--yellow-light);">Upgrade ke Premium</div>
      <div style="font-size:2rem;font-weight:900;color:var(--yellow-primary);white-space:nowrap;">Rp&nbsp;49.000<span style="font-size:1rem;font-weight:400;color:var(--gray-400);">/bulan</span></div>
      <div style="font-size:0.75rem;color:var(--gray-400);margin-top:6px;">Akses semua tutorial Intermediate & Advanced</div>
    </div>
    <div id="premiumPaySteps">
      ${paymentMethodsHTML('selectPremiumPay')}
      <div style="display:flex;gap:12px;">
        <button class="btn-secondary" style="flex:1;justify-content:center;" onclick="closeModal('tutorialModal')">Nanti Saja</button>
        <button class="btn-primary" style="flex:1;justify-content:center;" id="premiumPayBtn" onclick="processPremiumPay()" disabled style="opacity:0.5;">Berlangganan Sekarang</button>
      </div>
    </div>`;
  }
  openModal('tutorialModal');
}

let premiumPayMethod=null;
function selectPremiumPay(el,method) {
  document.querySelectorAll('#premiumPaySteps .payment-method').forEach(m=>m.classList.remove('selected'));
  el.classList.add('selected'); premiumPayMethod=method;
  const btn=document.getElementById('premiumPayBtn'); if(btn){btn.disabled=false;btn.style.opacity='1';}
}
function processPremiumPay() {
  const btn=document.getElementById('premiumPayBtn'); btn.textContent='Memproses...'; btn.disabled=true;
  setTimeout(()=>{
    document.getElementById('premiumPaySteps').innerHTML=`
    <div class="success-state" style="padding:20px 0;">
      <div class="success-icon-check"></div>
      <div class="success-title">Berlangganan Berhasil!</div>
      <p class="success-desc">Akses Premium kamu sudah aktif. Nikmati semua tutorial tanpa batas.</p>
      <button class="btn-primary" style="margin-top:16px;" onclick="closeModal('tutorialModal')">Mulai Belajar</button>
    </div>`;
    showToast('Selamat! Akses Premium aktif.','success');
  },1800);
}

// =====================================================
// CLOSE MODAL ON BACKDROP
// =====================================================
document.querySelectorAll('.modal-overlay').forEach(overlay=>{
  overlay.addEventListener('click',function(e){ if(e.target===this){this.classList.remove('active'); document.body.style.overflow='';} });
});

// =====================================================
// INIT
// =====================================================
document.addEventListener('DOMContentLoaded',()=>{
  observeAnimated();
  const today=new Date().toISOString().split('T')[0];
  const di=document.getElementById('bookingDate');
  if(di){di.min=today;di.value=today;}
});
