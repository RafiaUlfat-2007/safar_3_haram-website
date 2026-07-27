const agentProfiles = {
  mustafa: {
    name: 'Dr. Mustafa Khan',
    image: 'images/drmustafa.jfif',
    title: 'Senior Hajj Consultant',
    id: 'HR-001',
    branch: 'Makkah Office',
    experience: '9 years',
    languages: 'Arabic, English',
    rating: '★★★★★',
    status: 'Online',
    statusClass: 'status-online',
    about: 'Specialist in premium Hajj packages, visa guidance, and group coordination with a calm client-first approach.',
    services: ['Hajj Packages', 'Visa Assistance', 'Hotel Reservation', 'Group Tours'],
    bio: 'With nearly a decade in pilgrimage travel services, Dr. Mustafa has a strong record for managing complex group bookings, negotiating trusted hotel partnerships, and delivering rapid support through every visa step.',
  },
  aisha: {
    name: 'Aisha R.',
    image: 'images/aisha.jfif',
    title: 'Umrah Experience Lead',
    id: 'UM-014',
    branch: 'Madinah Hub',
    experience: '6 years',
    languages: 'English, Urdu',
    rating: '★★★★★',
    status: 'Offline',
    statusClass: 'status-offline',
    about: 'Focused on seamless Umrah journeys, hospitality, and family travel packages with personalized itinerary planning.',
    services: ['Umrah Packages', 'Hotel Reservation', 'Flight Booking', 'Customer Support'],
    bio: 'Aisha brings a thoughtful, family-first approach to Umrah planning, ensuring every traveler receives clear communication, careful hotel selection, and smooth logistics throughout the pilgrimage.',
  },
  khawar: {
    name: 'Khawar Khan',
    image: 'images/khawar khan.jfif',
    title: 'Visa Support Specialist',
    id: 'VS-009',
    branch: 'Jeddah Operations',
    experience: '5 years',
    languages: 'English, Arabic',
    rating: '★★★★★',
    status: 'Online',
    statusClass: 'status-online',
    about: 'Expert in visa processing, document support, and fast response for pilgrims who need a reliable travel partner.',
    services: ['Visa Assistance', 'Flight Booking', 'Hotel Reservation', 'Travel Consultation'],
    bio: 'Khawar specializes in fast and reliable visa support, helping pilgrims navigate requirements and document processing clearly while keeping travel plans on schedule.',
  },
  fatima: {
    name: 'Fatima K.',
    image: 'images/fatima.jfif',
    title: 'Group Travel Manager',
    id: 'GT-022',
    branch: 'Lahore Office',
    experience: '3 years',
    languages: 'Hindi, Urdu',
    rating: '★★★★★',
    status: 'Offline',
    statusClass: 'status-offline',
    about: 'Reliable in planning family and group pilgrimage packages with specialist coordination for shared travel needs.',
    services: ['Group Tours', 'Hajj Packages', 'Customer Support', 'Visa Assistance'],
    bio: 'Fatima excels at arranging group travel and family pilgrimages, making each journey efficient and comfortable through strong coordination and communication.',
  },
  sadia: {
    name: 'Sadia Ali',
    image: 'images/sadia.jfif',
    title: 'Flight & Hotel Coordinator',
    id: 'FH-017',
    branch: 'Riyadh Support',
    experience: '8 years',
    languages: 'Arabic, English',
    rating: '★★★★★',
    status: 'Online',
    statusClass: 'status-online',
    about: 'Handles flight and hotel bookings for pilgrims with fast confirmation, flexible packages, and trusted supplier relationships.',
    services: ['Flight Booking', 'Hotel Reservation', 'Travel Consultation', 'Customer Support'],
    bio: 'Sadia manages travel logistics with speed and accuracy, ensuring pilgrims receive the best available flight and accommodation options for their journey.',
  },
  ali: {
    name: 'Ali Raza',
    image: 'images/ali.jfif',
    title: 'Senior Accommodation Specialist',
    id: 'HR-011',
    branch: 'Jeddah Support',
    experience: '5 years',
    languages: 'English, Urdu',
    rating: '★★★★★',
    status: 'Offline',
    statusClass: 'status-offline',
    about: 'Specialized in hotel reservation and room coordination for pilgrims with premium service standards and fast confirmations.',
    services: ['Hotel Reservation', 'Group Tours', 'Hajj Packages', 'Customer Support'],
    bio: 'Ali brings premium accommodation expertise to each pilgrimage plan, securing reliable hotels and room options that match pilgrims’ needs and preferences.',
  }
};

function getServiceIcon(service) {
  const iconMap = {
    'Hajj Packages': 'fa-kaaba',
    'Visa Assistance': 'fa-passport',
    'Hotel Reservation': 'fa-hotel',
    'Group Tours': 'fa-users',
    'Umrah Packages': 'fa-mosque',
    'Flight Booking': 'fa-plane',
    'Customer Support': 'fa-headset',
    'Travel Consultation': 'fa-comments',
    'Flight & Hotel Coordination': 'fa-plane-departure',
    'Premium Accommodation': 'fa-bed'
  };
  return iconMap[service] || 'fa-circle-check';
}

function loadAgentProfile() {
  const params = new URLSearchParams(window.location.search);
  const agentId = params.get('id') || document.body.getAttribute('data-agent') || 'mustafa';
  const profile = agentProfiles[agentId] || agentProfiles.mustafa;

  document.title = `${profile.name} — Safar-e-Haram Consultant`;
  const heroImg = document.querySelector('.profile-avatar img');
  if (heroImg) heroImg.src = profile.image;
  const nameEl = document.querySelector('.profile-summary h1');
  if (nameEl) nameEl.textContent = profile.name;
  const titleEl = document.querySelector('.profile-summary .muted');
  if (titleEl) titleEl.textContent = profile.title;

  document.querySelectorAll('.profile-meta-grid div').forEach(div => {
    const label = div.querySelector('strong')?.textContent?.trim();
    const valueEl = div.querySelector('span');
    if (!label || !valueEl) return;
    if (label.includes('Employee ID')) valueEl.textContent = profile.id;
    if (label.includes('Department')) valueEl.textContent = 'Travel Consultancy';
    if (label.includes('Office Branch')) valueEl.textContent = profile.branch;
    if (label.includes('Joining Date')) valueEl.textContent = 'Jan 2018';
    if (label.includes('Experience')) valueEl.textContent = profile.experience;
    if (label.includes('Status')) {
      valueEl.className = profile.statusClass;
      valueEl.innerHTML = `<i class="fa-solid fa-circle"></i> ${profile.status}`;
    }
  });

  const aboutText = document.querySelector('.profile-about-text');
  if (aboutText) aboutText.textContent = profile.about;
  const skillGrid = document.querySelector('.skill-grid');
  if (skillGrid) {
    skillGrid.innerHTML = profile.services.map(service => `<div class="skill-pill"><i class="fa-solid ${getServiceIcon(service)}"></i><span>${service}</span></div>`).join('');
  }

  const bioEl = document.querySelector('.bio-section p');
  if (bioEl) bioEl.textContent = profile.bio;

  const avatarImg = document.querySelector('.profile-avatar img');
  if (avatarImg) avatarImg.alt = profile.name;
}

function initProfileReveal() {
  const elements = document.querySelectorAll('.scroll-reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  loadAgentProfile();
  initProfileReveal();
});
