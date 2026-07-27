// Smooth reveal on scroll
document.addEventListener('DOMContentLoaded', function(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    })
  }, {threshold: 0.12});
  document.querySelectorAll('.reveal, .reveal-small').forEach(el=>obs.observe(el));

  // Navbar active on scroll (simple)
  const sections = document.querySelectorAll('main section');
  const navLinks = document.querySelectorAll('.navbar .nav-link');
  const sectionObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(a=> a.classList.toggle('active', a.getAttribute('href')===('#'+entry.target.id)));
      }
    });
  }, {threshold:0.45});
  sections.forEach(s=>sectionObserver.observe(s));
});
