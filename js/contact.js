document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const elems = {
    fullName: document.getElementById('fullName'),
    phone: document.getElementById('phone'),
    email: document.getElementById('email'),
    whatsapp: document.getElementById('whatsapp'),
    country: document.getElementById('country'),
    inquiryType: document.getElementById('inquiryType'),
    preferredMonth: document.getElementById('preferredMonth'),
    pilgrims: document.getElementById('pilgrims'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message'),
    submitBtn: document.getElementById('submitBtn'),
    spinner: document.getElementById('spinner'),
    formStatus: document.getElementById('formStatus')
  };

  const validators = {
    fullName: value => {
      if (!value || value.trim().length < 3) return 'Please enter your full name.';
      if (!/^[A-Za-z\s'.-]{3,}$/.test(value.trim())) return 'Please enter your full name.';
      return '';
    },
    email: value => {
      if (!value) return 'Please enter a valid email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
      return '';
    },
    phone: value => {
      if (!value) return 'Please enter a valid phone number.';
      if (!/^\d{10,15}$/.test(value.replace(/\s|\+/g, ''))) return 'Please enter a valid phone number.';
      return '';
    },
    whatsapp: value => {
      if (!value) return '';
      if (!/^\d{10,15}$/.test(value.replace(/\s|\+/g, ''))) return 'Please enter a valid WhatsApp number.';
      return '';
    },
    country: value => {
      if (!value) return 'Please select your country.';
      return '';
    },
    inquiryType: value => {
      if (!value) return 'Please select an inquiry type.';
      return '';
    },
    subject: value => {
      if (!value || value.trim().length < 5) return 'Subject is required.';
      return '';
    },
    message: value => {
      if (!value) return 'Message must be between 20 and 500 characters.';
      const len = value.trim().length;
      if (len < 20 || len > 500) return 'Message must be between 20 and 500 characters.';
      return '';
    },
    pilgrims: value => {
      if (!value) return '';
      const n = Number(value);
      if (!Number.isFinite(n) || n <= 0) return 'Please enter a valid number of pilgrims.';
      return '';
    }
  };

  function showError(inputElem, message) {
    if (!inputElem) return;
    const help = document.getElementById(`${inputElem.id}Help`);
    inputElem.classList.remove('is-valid');
    inputElem.classList.add('is-invalid');
    inputElem.setAttribute('aria-invalid', 'true');
    if (help) help.textContent = message;
  }

  function showSuccess(inputElem) {
    if (!inputElem) return;
    const help = document.getElementById(`${inputElem.id}Help`);
    inputElem.classList.remove('is-invalid');
    inputElem.classList.add('is-valid');
    inputElem.removeAttribute('aria-invalid');
    if (help) help.textContent = '';
  }

  function validateField(key) {
    const el = elems[key];
    if (!el) return true;
    const value = el.value || '';
    const error = validators[key](value);
    if (error) {
      showError(el, error);
      return false;
    }
    showSuccess(el);
    return true;
  }

  function checkFormValidity() {
    return ['fullName', 'phone', 'email', 'country', 'inquiryType', 'subject', 'message']
      .every(key => validateField(key));
  }

  ['fullName', 'phone', 'email', 'whatsapp', 'country', 'inquiryType', 'preferredMonth', 'pilgrims', 'subject', 'message']
    .forEach(key => {
      const el = elems[key];
      if (!el) return;
      const eventType = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(eventType, () => {
        if (validators[key]) validateField(key);
        if (elems.submitBtn) elems.submitBtn.disabled = !checkFormValidity();
      });
    });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form) return;

    let valid = true;
    Object.keys(validators).forEach(key => {
      if (!validateField(key)) valid = false;
    });

    if (!valid) {
      if (elems.formStatus) {
        elems.formStatus.style.color = '#E25';
        elems.formStatus.textContent = 'Please fix the errors above before sending your message.';
      }
      if (elems.submitBtn) elems.submitBtn.disabled = false;
      return;
    }

    if (elems.spinner) elems.spinner.style.display = 'inline-block';
    if (elems.submitBtn) elems.submitBtn.disabled = true;
    if (elems.formStatus) {
      elems.formStatus.textContent = '';
      elems.formStatus.style.color = '#1a7f17';
    }

    setTimeout(() => {
      if (elems.spinner) elems.spinner.style.display = 'none';
      if (elems.formStatus) {
        elems.formStatus.style.color = '#1a7f17';
        elems.formStatus.textContent = 'Thank you! Your inquiry has been sent successfully. Our travel consultant will contact you within 24 hours.';
      }
      form.reset();
      Object.values(elems).forEach(el => {
        if (el && el.classList) el.classList.remove('is-invalid', 'is-valid');
      });
      if (elems.submitBtn) elems.submitBtn.disabled = true;
    }, 1200);
  });
});
