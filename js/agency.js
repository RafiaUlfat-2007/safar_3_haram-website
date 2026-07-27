// Hotel dropdowns open corresponding hotel page
const bindHotelDropdowns = () => {
  document.querySelectorAll('.hotel-select').forEach(function(sel){
    sel.addEventListener('change', function(e){
      const val = e.target.value;
      if(val){
        // open in same tab
        window.location.href = val;
      }
    });
  });
};

// Mobile nav toggle binding
const bindNavToggle = () => {
  if (window.__navToggleHandlerAttached) return;
  window.__navToggleHandlerAttached = true;

  document.addEventListener('click', (event) => {
    const toggle = event.target.closest('#navToggle');
    if(!toggle) return;
    const navMenu = document.getElementById('navMenu');
    if(!navMenu) return;
    navMenu.classList.toggle('open');
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    event.preventDefault();
  });
};

const initAgencyScripts = () => {
  window.__agencyScriptReady = true;
  bindHotelDropdowns();
  bindNavToggle();

  // Enhanced button interactivity with ripple effect
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e){
      // Create ripple effect
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255,255,255,0.5);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        animation: ripple-animate 0.6s ease-out;
        pointer-events: none;
      `;
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });

    // Add focus state styling
    button.addEventListener('focus', function(){
      this.style.boxShadow = '0 0 0 3px rgba(212,175,55,0.3)';
    });

    button.addEventListener('blur', function(){
      this.style.boxShadow = '';
    });
  });

  // Add CSS animation for ripple effect
  if(!document.querySelector('style[data-ripple]')){
    const style = document.createElement('style');
    style.setAttribute('data-ripple', 'true');
    style.textContent = `
      @keyframes ripple-animate {
        from {
          opacity: 1;
          transform: scale(0);
        }
        to {
          opacity: 0;
          transform: scale(1);
        }
      }
    `;
    document.head.appendChild(style);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAgencyScripts);
} else {
  initAgencyScripts();
}
