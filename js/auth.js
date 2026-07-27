/* Simple auth state via localStorage */
(function(){
  function getUser(){
    try{ return JSON.parse(localStorage.getItem('sehUser')||'null'); }catch(e){ return null; }
  }
  function renderNav(){
    const u = getUser();
    document.querySelectorAll('[data-auth="guest"]').forEach(el=>el.style.display = u?'none':'');
    document.querySelectorAll('[data-auth="user"]').forEach(el=>el.style.display = u?'':'none');
    if(u){
      const nm = u.name || (u.email||'User').split('@')[0];
      document.querySelectorAll('[data-user-name]').forEach(el=>el.textContent = nm);
    }
  }
  function login(email,name){
    localStorage.setItem('sehUser', JSON.stringify({email, name: name||email.split('@')[0]}));
  }
  function logout(){ localStorage.removeItem('sehUser'); location.href='index.html'; }

  function createRipple(event, button){
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    button.appendChild(ripple);
    ripple.addEventListener('animationend', ()=> ripple.remove());
  }

  function setFieldState(shell, isValid, message){
    if(!shell) return;
    const errorEl = shell.querySelector('.field-error');
    shell.classList.toggle('error', !isValid);
    shell.classList.toggle('success', isValid);
    if(errorEl){ errorEl.textContent = message || ''; }
  }

  function syncFloatingLabel(input){
    const shell = input.closest('.field-shell');
    if(!shell) return;
    const hasValue = input.type === 'radio' || input.type === 'checkbox' ? false : input.value.trim().length > 0;
    shell.classList.toggle('has-value', hasValue);
  }

  function validateField(fieldName, form){
    const fieldMap = {
      fullName: form.querySelector('#fullName'),
      fatherName: form.querySelector('#fatherName'),
      dob: form.querySelector('#dob'),
      gender: form.querySelectorAll('input[name="gender"]'),
      nic: form.querySelector('#nic'),
      persons: form.querySelector('#persons'),
      days: form.querySelector('#days'),
      phone: form.querySelector('#phone'),
      email: form.querySelector('#email'),
      country: form.querySelector('#country'),
      address: form.querySelector('#address')
    };
    const field = fieldMap[fieldName];
    if(!field) return true;

    const shell = fieldName === 'gender' ? field[0].closest('.field-shell') : field.closest('.field-shell');

    if(fieldName === 'fullName' || fieldName === 'fatherName'){
      const value = field.value.trim();
      const isValid = value.length >= 2;
      const message = value ? `${fieldName === 'fullName' ? 'Full Name' : 'Father/Husband Name'} is required.` : `${fieldName === 'fullName' ? 'Full Name' : 'Father/Husband Name'} is required.`;
      setFieldState(shell, isValid, isValid ? '' : message);
      field.setAttribute('aria-invalid', (!isValid).toString());
      return isValid;
    }

    if(fieldName === 'dob'){
      const isValid = Boolean(field.value);
      setFieldState(shell, isValid, isValid ? '' : 'Please select your Date of Birth.');
      field.setAttribute('aria-invalid', (!isValid).toString());
      return isValid;
    }

    if(fieldName === 'gender'){
      const isValid = Array.from(field).some(input => input.checked);
      setFieldState(shell, isValid, isValid ? '' : 'Please select your Gender.');
      return isValid;
    }

    if(fieldName === 'nic'){
      const value = field.value.trim();
      const normalized = value.replace(/-/g, '');
      const isValid = /^\d{13}$/.test(normalized);
      setFieldState(shell, isValid, isValid ? '' : 'Enter a valid NICOP/CNIC Number.');
      field.setAttribute('aria-invalid', (!isValid).toString());
      return isValid;
    }

    if(fieldName === 'persons' || fieldName === 'days'){
      const value = Number(field.value);
      const min = fieldName === 'persons' ? 1 : 1;
      const max = fieldName === 'persons' ? 20 : 60;
      const isValid = Number.isInteger(value) && value >= min && value <= max;
      const message = fieldName === 'persons' ? 'Enter Number of Persons.' : 'Enter Number of Days.';
      setFieldState(shell, isValid, isValid ? '' : message);
      field.setAttribute('aria-invalid', (!isValid).toString());
      return isValid;
    }

    if(fieldName === 'phone'){
      const digits = field.value.replace(/\D/g, '');
      const isValid = digits.length >= 10 && digits.length <= 15;
      setFieldState(shell, isValid, isValid ? '' : 'Enter a valid Phone Number.');
      field.setAttribute('aria-invalid', (!isValid).toString());
      return isValid;
    }

    if(fieldName === 'email'){
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      setFieldState(shell, isValid, isValid ? '' : 'Please enter a valid Email Address.');
      field.setAttribute('aria-invalid', (!isValid).toString());
      return isValid;
    }

    if(fieldName === 'country'){
      const isValid = Boolean(field.value);
      setFieldState(shell, isValid, isValid ? '' : 'Please select your Country.');
      field.setAttribute('aria-invalid', (!isValid).toString());
      return isValid;
    }

    if(fieldName === 'address'){
      const isValid = field.value.trim().length >= 8;
      setFieldState(shell, isValid, isValid ? '' : 'Complete Address is required.');
      field.setAttribute('aria-invalid', (!isValid).toString());
      return isValid;
    }

    return true;
  }

  function validateForm(form){
    const fields = ['fullName','fatherName','dob','gender','nic','persons','days','phone','email','country','address'];
    return fields.every(field => validateField(field, form));
  }

  function resetFormState(form){
    form.reset();
    form.querySelectorAll('.field-shell').forEach(shell => {
      shell.classList.remove('error','success','has-value');
      const errorEl = shell.querySelector('.field-error');
      if(errorEl){ errorEl.textContent = ''; }
    });
    form.querySelectorAll('input,select,textarea').forEach(input => {
      input.setAttribute('aria-invalid', 'false');
      syncFloatingLabel(input);
    });
    const counter = form.querySelector('#remarksCounter');
    if(counter){ counter.textContent = '0 / 500'; }
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    renderNav();

    const lf = document.getElementById('loginForm');
    if(lf) lf.addEventListener('submit',e=>{
      e.preventDefault();
      const fd = new FormData(lf);
      const email = (fd.get('email')||'').toString().trim();
      if(!email){ return; }
      login(email);
      location.href = 'index.html';
    });

    const rf = document.getElementById('registerForm');
    if(rf) rf.addEventListener('submit',e=>{
      e.preventDefault();
      const fd = new FormData(rf);
      const email = (fd.get('email')||'').toString().trim();
      const name = (fd.get('name')||'').toString().trim();
      if(!email||!name){ return; }
      login(email,name);
      location.href = 'index.html';
    });

    const lo = document.getElementById('logoutBtn');
    if(lo) lo.addEventListener('click', e=>{ e.preventDefault(); logout(); });

    const form = document.getElementById('travelRegistrationForm');
    if(form){
      const submitBtn = form.querySelector('.registration-submit');
      const clearBtn = document.getElementById('clearFormBtn');
      const successMessage = document.getElementById('registrationSuccessMessage');
      const successActions = document.getElementById('registrationSuccessActions');
      const remarks = form.querySelector('#remarks');
      const counter = form.querySelector('#remarksCounter');
      const fieldInputs = form.querySelectorAll('input,select,textarea');

      fieldInputs.forEach(input => {
        if(input.type === 'radio') {
          input.addEventListener('change', ()=> validateField('gender', form));
        } else {
          input.addEventListener('blur', ()=> {
            const fieldName = input.id || input.name;
            if(fieldName === 'remarks'){ return; }
            const normalizedField = fieldName === 'fatherName' ? 'fatherName' : fieldName;
            validateField(normalizedField, form);
          });
          input.addEventListener('input', ()=> {
            const fieldName = input.id || input.name;
            if(fieldName === 'remarks'){ 
              if(counter){ counter.textContent = `${Math.min(remarks.value.length, 500)} / 500`; }
              return; 
            }
            const normalizedField = fieldName === 'fatherName' ? 'fatherName' : fieldName;
            validateField(normalizedField, form);
            syncFloatingLabel(input);
          });
          input.addEventListener('change', ()=> {
            const fieldName = input.id || input.name;
            const normalizedField = fieldName === 'fatherName' ? 'fatherName' : fieldName;
            validateField(normalizedField, form);
            syncFloatingLabel(input);
          });
        }
        syncFloatingLabel(input);
      });

      if(remarks){
        remarks.addEventListener('input', ()=> {
          if(counter){ counter.textContent = `${Math.min(remarks.value.length, 500)} / 500`; }
        });
      }

      const clearSuccessMessage = ()=>{
        if(successMessage){
          successMessage.textContent = '';
          successMessage.classList.remove('show');
        }
        if(successActions){
          successActions.style.display = 'none';
        }
      };

      form.addEventListener('submit', e=>{
        e.preventDefault();
        const isValid = validateForm(form);
        if(!isValid){
          form.classList.add('was-validated');
        }
        if(submitBtn){
          submitBtn.classList.add('is-loading');
          submitBtn.disabled = true;
        }
        window.setTimeout(()=>{
          if(submitBtn){
            submitBtn.classList.remove('is-loading');
            submitBtn.disabled = false;
          }
          if(isValid){
            resetFormState(form);
          }
          if(successMessage){
            successMessage.textContent = 'Registration submitted successfully. Our team will contact you soon.';
            successMessage.classList.add('show');
          }
          if(successActions){
            successActions.style.display = 'flex';
          }
        }, 900);
      });

      if(clearBtn){
        clearBtn.addEventListener('click', e=>{
          e.preventDefault();
          const hasValues = Array.from(form.querySelectorAll('input,select,textarea')).some(input => input.type === 'radio' ? input.checked : input.value.trim().length > 0);
          if(hasValues && !window.confirm('Clear all registration details?')) return;
          resetFormState(form);
        });
      }

      form.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', event => {
          if(button.classList.contains('registration-submit') || button.classList.contains('registration-clear')){
            createRipple(event, button);
          }
        });
      });

      if(successActions){
        successActions.querySelectorAll('[data-close-success]').forEach(button => {
          button.addEventListener('click', ()=> {
            clearSuccessMessage();
          });
        });
      }
    }
  });

  window.SEH_AUTH = { getUser, login, logout };
})();
