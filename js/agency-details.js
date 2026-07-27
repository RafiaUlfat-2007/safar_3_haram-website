const agencyProfiles = {
  'almadinah': {
    name: 'Al-Madinah Al-Munawwarah Travels',
    location: 'Karachi, Pakistan',
    rating: '4.9/5',
    banner: 'images/hero-kaaba.jpg',
    description: 'A licensed Hajj and Umrah operator with premium spiritual service, seamless logistics and knowledgeable guidance across every stage of the pilgrimage.',
    descriptionFull: 'Al-Madinah Al-Munawwarah Travels specializes in balanced pilgrim experiences with a focus on comfort, halal hospitality, and reliable support from arrival through departure.',
    services: ['Customized Hajj itinerary planning', 'Visa and transport handling', 'Premium hotel partnerships', 'Women-friendly and senior-friendly arrangements', 'Guided Haram visits and lectures'],
    highlights: ['Verified by Saudi authorities', '24/7 pilgrim support team', 'Multiple package durations', 'Madinah & Makkah hotel guarantee', 'Tailored group and family journeys'],
    packages: [
      { name: 'Economy Hajj', duration: '15 days', price: '795,000 SAR', inclusions: ['Sharing 5-bed room', 'Walking distance to Haram', 'Standard Mina tents', 'Visa + air ticket + transport', 'Group leader assistance'] },
      { name: 'Standard Hajj', duration: '21 days', price: '1,250,000 SAR', inclusions: ['3-bed sharing rooms', '800 m from Haram', 'Upgraded Mina tents (AC)', 'Madinah 8 nights, Makkah 12', 'Daily lectures & dars'] },
      { name: 'VIP Hajj', duration: '30 days', price: '2,150,000 SAR', inclusions: ['Double / single 5★ room', 'Hilton-tier hotel', 'VIP Mina camp + Aziziya', 'Madinah 10 nights, Makkah 20', 'Private guide & wheelchair on request'] }
    ],
    reviews: [
      { title: 'Reliable support every step', rating: '4.9/5', text: 'The team was with us from visa to departure. Comfortable hotels and precise guidance made our Hajj easy.' },
      { title: 'Beautiful spiritual journey', rating: '4.8/5', text: 'Great planning and respectful guides helped me focus on worship. Every detail was handled professionally.' }
    ],
    contact: { phone: '+966 5000 00001', email: 'info@almadinahtravels.com', address: 'Suite 804, Al Faisaliah Tower, Jeddah, Saudi Arabia', whatsapp: 'https://wa.me/966500000001?text=Assalamu%20alaikum%20I%20would%20like%20to%20book%20with%20Al-Madinah%20Al-Munawwarah%20Travels.' }
  },
  'darussalam': {
    name: 'Dar-us-Salam Tours',
    location: 'Lahore, Pakistan',
    rating: '4.8/5',
    banner: 'images/hero-kaaba.jpg',
    description: 'Dar-us-Salam Tours offers trusted pilgrimage planning with a strong reputation for safe travel, clear guidance, and comfortable stay options.',
    descriptionFull: 'With years of experience serving pilgrims, Dar-us-Salam Tours creates journeys that combine devotion, safety, and comfort through carefully chosen hotels and transport.',
    services: ['Visa processing and boarding', 'Guided pilgrimage rituals', 'Family-friendly accommodations', 'Madinah ziyarat coordination', '24-hour emergency assistance'],
    highlights: ['Licensed Hajj operator', 'Senior-friendly services', 'Highly rated guidance team', 'Multiple departure dates', 'Clear pre-travel orientation'],
    packages: [
      { name: 'Smart Hajj', duration: '15 days', price: '850,000 SAR', inclusions: ['4-bed sharing', 'Hotel 600m from Haram', 'Standard Mina + Muzdalifah service', 'Visa + flight + ground transport', 'Trained scholar in group'] },
      { name: 'Premier Hajj', duration: '21 days', price: '1,395,000 SAR', inclusions: ['Triple sharing', 'Madinah Movenpick / similar', 'Upgraded Aziziya residence', 'All meals included', 'Daily Q&A with scholar'] },
      { name: 'Royal Hajj', duration: '30 days', price: '2,495,000 SAR', inclusions: ['Double room 5★', 'Swissôtel Makkah / Anjum', 'VIP Mina (AC + carpet + private bath)', 'Direct flights, business option', 'Personal helper for elderly'] }
    ],
    reviews: [
      { title: 'Very organized team', rating: '4.8/5', text: 'The itinerary was tight but flexible. The staff helped us every day and the hotel locations were excellent.' },
      { title: 'Trusted pilgrim partner', rating: '4.7/5', text: 'Everything from the visa to the final Tawaf was coordinated smoothly. Highly recommended for first-time pilgrims.' }
    ],
    contact: { phone: '+966 5000 00002', email: 'support@darussalamtours.com', address: 'Al Hadaf Tower, Jeddah, Saudi Arabia', whatsapp: 'https://wa.me/966500000002?text=Assalamu%20alaikum%20I%20would%20like%20to%20book%20with%20Dar-us-Salam%20Tours.' }
  },
  'noor': {
    name: 'Noor Hajj & Umrah Services',
    location: 'Islamabad, Pakistan',
    rating: '4.7/5',
    banner: 'images/hero-kaaba.jpg',
    description: 'Noor Hajj & Umrah Services focuses on devotion-first pilgrimages, with clear instructions, halal hospitality, and excellent group coordination.',
    descriptionFull: 'Noor Hajj & Umrah Services supports pilgrims with practical arrangements, detailed ritual briefings, and a caring team throughout the sacred journey.',
    services: ['Express Hajj and Umrah planning', 'Local support in Saudi Arabia', 'Package customization', 'Bilingual guides', 'Women-only support services'],
    highlights: ['Fast visa support', 'Trusted local ground partners', 'Clear ritual guidance', 'Affordable group packages', 'Dedicated customer care'],
    packages: [
      { name: 'Express Hajj', duration: '10 days', price: '695,000 SAR', inclusions: ['Quad sharing room', 'Hotel within 1.5 km of Haram', 'Quick Mina arrangement', 'Visa + economy flight', 'Group orientation in Urdu'] },
      { name: 'Family Hajj', duration: '21 days', price: '1,180,000 SAR', inclusions: ['Family rooms for 2-4', 'Connected rooms available', 'Madinah 8 + Makkah 13', 'Halal meals 3x/day', 'Women guide for sisters'] },
      { name: 'Deluxe Hajj', duration: '30 days', price: '2,050,000 SAR', inclusions: ['Twin sharing premium room', 'Fairmont / Conrad Makkah', 'Premium Mina with private bath', 'Private transport throughout', '24/7 medical support'] }
    ],
    reviews: [
      { title: 'Smooth and supportive', rating: '4.7/5', text: 'Helpful team and comfortable arrangements. We felt safe and supported during the entire journey.' },
      { title: 'Excellent communication', rating: '4.7/5', text: 'The guides explained every ritual clearly and the local staff were always responsive.' }
    ],
    contact: { phone: '+966 5000 00003', email: 'hello@noorhajj.com', address: 'Al Andalus District, Madinah, Saudi Arabia', whatsapp: 'https://wa.me/966500000003?text=Assalamu%20alaikum%20I%20would%20like%20to%20book%20with%20Noor%20Hajj%20%26%20Umrah%20Services.' }
  },
  'kaaba': {
    name: 'Ka\'aba Khidmat Foundation',
    location: 'Multan, Pakistan',
    rating: '4.9/5',
    banner: 'images/hero-kaaba.jpg',
    description: 'Ka\'aba Khidmat Foundation combines devotional care and modern logistics for a dignified pilgrimage experience.',
    descriptionFull: 'This foundation provides accessible packages and reliable in-country support, helping pilgrims focus on prayer and pilgrimage rituals with confidence.',
    services: ['Affordable Hajj packages', 'Inclusive travel support', 'Dedicated pilgrimage mentors', 'Structured dua and lecture sessions', 'Health assistance on route'],
    highlights: ['High trust rating', 'Affordable comfort solutions', 'Imam-led groups', 'Senior-friendly planning', 'Dedicated family packages'],
    packages: [
      { name: 'Affordable Hajj', duration: '15 days', price: '775,000 SAR', inclusions: ['5-bed dorm', 'Walkable from Haram', 'Standard Aziziya', 'Visa + ticket + transport', 'Free Hajj training in Pakistan'] },
      { name: 'Comfort Hajj', duration: '21 days', price: '1,320,000 SAR', inclusions: ['Triple sharing', '700m to Haram', 'Premium Aziziya apartments', '8 Madinah + 13 Makkah nights', 'Senior support included'] },
      { name: 'Imperial Hajj', duration: '40 days', price: '2,895,000 SAR', inclusions: ['Single/double royal suites', 'Address Makkah / Raffles tier', 'Premium Mina camp', '12 Madinah + 28 Makkah nights', 'Personal muallim & driver'] }
    ],
    reviews: [
      { title: 'Premium value with trust', rating: '4.9/5', text: 'A remarkable pilgrimage experience. The team handled all details and allowed us to concentrate on worship.' },
      { title: 'Caring and dependable', rating: '4.8/5', text: 'We appreciated the dedicated support and comfortable hotel choices at every stage of the trip.' }
    ],
    contact: { phone: '+966 5000 00004', email: 'contact@kaabakhidmat.com', address: 'Al Zahra Plaza, Riyadh, Saudi Arabia', whatsapp: 'https://wa.me/966500000004?text=Assalamu%20alaikum%20I%20would%20like%20to%20book%20with%20Kaaba%20Khidmat%20Foundation.' }
  }
};

function renderAgencyDetails() {
  const params = new URLSearchParams(window.location.search);
  const agencyKey = params.get('id');
  const agency = agencyProfiles[agencyKey];

  if (!agency) {
    const mainContainer = document.querySelector('main .container');
    if (mainContainer) {
      mainContainer.innerHTML = '<div class="section-head"><h1>Agency not found</h1><p class="muted">Please return to the Hajj or Umrah page and select a verified agency.</p></div>';
    }
    return;
  }

  document.title = `${agency.name} — Safar-e-Haram`;
  document.getElementById('agency-name').textContent = agency.name;
  document.getElementById('agency-location').textContent = agency.location;
  document.getElementById('agency-rating').textContent = agency.rating;
  document.getElementById('agency-banner-img').src = agency.banner;
  document.getElementById('agency-description-short').textContent = agency.description;
  document.getElementById('agency-description-full').textContent = agency.descriptionFull;

  const coreServicesList = document.getElementById('agency-services-list');
  const highlightsList = document.getElementById('agency-highlights');
  [coreServicesList, highlightsList].forEach(el => { if (el) el.innerHTML = ''; });

  agency.services.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    coreServicesList.appendChild(li);
  });

  agency.highlights.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    highlightsList.appendChild(li);
  });

  const packagesGrid = document.getElementById('packages-grid');
  packagesGrid.innerHTML = '';
  agency.packages.forEach(pkg => {
    const card = document.createElement('article');
    card.className = 'package-card';
    card.innerHTML = `
      <div class="package-card-head">
        <h3>${pkg.name}</h3>
        <div class="package-duration">${pkg.duration}</div>
        <div class="package-price">${pkg.price}</div>
      </div>
      <ul>${pkg.inclusions.map(item => `<li>${item}</li>`).join('')}</ul>
      <div class="package-card-actions">
        <a href="register.html" class="btn btn-outline">View Package</a>
        <a href="register.html" class="btn btn-gold">Book Now</a>
      </div>
    `;
    packagesGrid.appendChild(card);
  });

  const reviewGrid = document.getElementById('review-grid');
  reviewGrid.innerHTML = '';
  agency.reviews.forEach(review => {
    const card = document.createElement('article');
    card.className = 'review-card';
    card.innerHTML = `
      <div class="review-header">
        <div class="review-title">${review.title}</div>
        <div class="review-rating"><i class="fa-solid fa-star"></i> ${review.rating}</div>
      </div>
      <p>${review.text}</p>
    `;
    reviewGrid.appendChild(card);
  });

  const phoneLink = document.getElementById('contact-phone-link');
  const emailLink = document.getElementById('contact-email-link');
  const phoneBtn = document.getElementById('contact-call-btn');
  const emailBtn = document.getElementById('contact-email-btn');
  phoneLink.textContent = agency.contact.phone;
  emailLink.textContent = agency.contact.email;
  document.getElementById('contact-address').textContent = agency.contact.address;
  const telValue = agency.contact.phone.replace(/[^+\d]/g,'');
  phoneLink.href = `tel:${telValue}`;
  phoneBtn.href = `tel:${telValue}`;
  emailLink.href = `mailto:${agency.contact.email}`;
  emailBtn.href = `mailto:${agency.contact.email}`;

  const whatsappLinks = document.querySelectorAll('#whatsapp-bottom, #wa-link');
  whatsappLinks.forEach(link => link.href = agency.contact.whatsapp);
}

document.addEventListener('DOMContentLoaded', renderAgencyDetails);
