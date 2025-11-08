// Mobile nav toggle with improved UX
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav-list');
  const header = document.querySelector('.site-header');
  
  if (toggle && list) {
    // Toggle menu
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      list.classList.toggle('open');
      toggle.setAttribute('aria-expanded', list.classList.contains('open'));
    });
    
    // Close menu when clicking a link
    list.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        list.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && list.classList.contains('open')) {
        list.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && list.classList.contains('open')) {
        list.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    
    // Prevent body scroll when menu is open on mobile
    const observer = new MutationObserver(() => {
      if (list.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
    observer.observe(list, { attributes: true, attributeFilter: ['class'] });
  }
})();

// Countdown to Nov 27, 2026 08:00 SAST (UTC+2)
(function () {
  const dayEl = document.getElementById('cd-days');
  const hourEl = document.getElementById('cd-hours');
  const minEl = document.getElementById('cd-mins');
  const secEl = document.getElementById('cd-secs');
  if (!dayEl || !hourEl || !minEl || !secEl) return;

  const target = new Date('2026-11-27T08:00:00+02:00').getTime();

  function update() {
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    dayEl.textContent = String(days);
    hourEl.textContent = String(hours).padStart(2, '0');
    minEl.textContent = String(mins).padStart(2, '0');
    secEl.textContent = String(secs).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
})();

// Footer year
(function () {
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();

// Authentication with backend API
(function () {
  const API_URL = 'http://localhost:3000/api';
  const loginLink = document.getElementById('link-login');
  const registerLink = document.getElementById('link-register');
  const modalLogin = document.getElementById('modal-login');
  const modalRegister = document.getElementById('modal-register');
  const formLogin = document.getElementById('form-login');
  const formRegister = document.getElementById('form-register');
  const loginMessage = document.getElementById('login-message');
  const registerMessage = document.getElementById('register-message');

  function openModal(modal) { 
    if (modal) {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      // Prevent background scroll on mobile
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      // Focus first input for accessibility
      setTimeout(() => {
        const firstInput = modal.querySelector('input[type="text"], input[type="email"]');
        if (firstInput) firstInput.focus();
      }, 100);
    }
  }
  
  function closeModal(modal) { 
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      // Clear forms and messages
      if (modal === modalLogin) {
        formLogin?.reset();
        if (loginMessage) {
          loginMessage.hidden = true;
          loginMessage.textContent = '';
        }
      }
      if (modal === modalRegister) {
        formRegister?.reset();
        if (registerMessage) {
          registerMessage.hidden = true;
          registerMessage.textContent = '';
        }
      }
    }
  }
  
  function getUser() { 
    try { 
      return JSON.parse(localStorage.getItem('cus_user')||'null'); 
    } catch { 
      return null; 
    } 
  }
  
  function setUser(u) { 
    localStorage.setItem('cus_user', JSON.stringify(u)); 
    renderUser(); 
  }
  
  function clearUser() { 
    localStorage.removeItem('cus_user'); 
    renderUser(); 
  }

  function showMessage(element, message, type) {
    if (!element) return;
    element.textContent = message;
    element.className = `form-message ${type}`;
    element.hidden = false;
  }

  function setLoading(form, loading) {
    const btn = form?.querySelector('button[type="submit"]');
    const btnText = btn?.querySelector('.btn-text');
    const btnLoader = btn?.querySelector('.btn-loader');
    if (btn) {
      btn.disabled = loading;
      if (btnText) btnText.hidden = loading;
      if (btnLoader) btnLoader.hidden = !loading;
    }
  }

  function renderUser() {
    const navList = document.querySelector('.nav-list');
    if (!navList) return;
    const user = getUser();
    const loginItem = loginLink?.closest('li');
    const registerItem = registerLink?.closest('li');
    let userItem = navList.querySelector('li.header-user-item');
    if (!user) {
      if (userItem) userItem.remove();
      if (loginItem) loginItem.style.display = '';
      if (registerItem) registerItem.style.display = '';
    } else {
      if (!userItem) {
        userItem = document.createElement('li');
        userItem.className = 'header-user-item';
        navList.appendChild(userItem);
      }
      userItem.innerHTML = `<span class="header-user">Hello, <span class="name">${user.name?.split(' ')[0]||'Guest'}</span></span> <button id="btn-logout" class="btn btn-outline" style="padding:4px 10px">Logout</button>`;
      if (loginItem) loginItem.style.display = 'none';
      if (registerItem) registerItem.style.display = 'none';
      userItem.querySelector('#btn-logout')?.addEventListener('click', () => clearUser());
    }
  }

  // Event listeners
  loginLink?.addEventListener('click', (e) => { e.preventDefault(); openModal(modalLogin); });
  registerLink?.addEventListener('click', (e) => { e.preventDefault(); openModal(modalRegister); });
  
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeModal((e.target).closest('.modal'));
  }));
  
  // Close modal when clicking backdrop
  [modalLogin, modalRegister].forEach((modal) => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal(modal);
        }
      });
    }
  });
  
  document.addEventListener('keydown', (e) => { 
    if (e.key === 'Escape') { 
      closeModal(modalLogin); 
      closeModal(modalRegister); 
    } 
  });
  
  document.querySelectorAll('[data-switch]')?.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = (e.currentTarget).getAttribute('data-switch');
    if (target === 'login') { closeModal(modalRegister); openModal(modalLogin); }
    if (target === 'register') { closeModal(modalLogin); openModal(modalRegister); }
  }));

  // Register form
  formRegister?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(formRegister);
    const name = String(data.get('name')||'').trim();
    const email = String(data.get('email')||'').trim();
    const password = String(data.get('password')||'');

    if (!name || !email || password.length < 6) {
      showMessage(registerMessage, 'Please fill all fields correctly. Password must be at least 6 characters.', 'error');
      return;
    }

    setLoading(formRegister, true);
    showMessage(registerMessage, '', 'success');

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const result = await response.json();
      setLoading(formRegister, false);

      if (result.success) {
        showMessage(registerMessage, result.message || 'Account created successfully!', 'success');
        setUser(result.user);
        setTimeout(() => {
          closeModal(modalRegister);
        }, 1500);
      } else {
        showMessage(registerMessage, result.message || 'Registration failed. Please try again.', 'error');
      }
    } catch (error) {
      setLoading(formRegister, false);
      showMessage(registerMessage, 'Connection error. Please make sure the server is running.', 'error');
      console.error('Register error:', error);
    }
  });

  // Login form
  formLogin?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(formLogin);
    const email = String(data.get('email')||'').trim();
    const password = String(data.get('password')||'');

    if (!email || !password) {
      showMessage(loginMessage, 'Please enter email and password.', 'error');
      return;
    }

    setLoading(formLogin, true);
    showMessage(loginMessage, '', 'success');

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();
      setLoading(formLogin, false);

      if (result.success) {
        showMessage(loginMessage, result.message || 'Login successful!', 'success');
        setUser(result.user);
        setTimeout(() => {
          closeModal(modalLogin);
        }, 1500);
      } else {
        showMessage(loginMessage, result.message || 'Invalid email or password.', 'error');
      }
    } catch (error) {
      setLoading(formLogin, false);
      showMessage(loginMessage, 'Connection error. Please make sure the server is running.', 'error');
      console.error('Login error:', error);
    }
  });

  // Initialize
  renderUser();
})();

// PayFast integration (redirect with query params). Replace with your merchant details.
(function () {
  const btn = document.getElementById('btn-payfast');
  if (!btn) return;

  const cfg = {
    sandbox: true, // set to false in production
    merchant_id: '10000100', // TODO: replace with your merchant_id
    merchant_key: '46f0cd694581a', // TODO: replace with your merchant_key
    return_url: location.href,
    cancel_url: location.href,
    notify_url: location.href,
    item_name: 'Cruising Uniquely So Deposit',
    amount: '1000.00', // example deposit; update as needed
    name_first: '',
    name_last: '',
    email_address: ''
  };

  function buildUrl(params) {
    const base = cfg.sandbox ? 'https://sandbox.payfast.co.za/eng/process' : 'https://www.payfast.co.za/eng/process';
    const usp = new URLSearchParams(params);
    return `${base}?${usp.toString()}`;
  }

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem('cus_user')||'null');
    } catch {
      return null;
    }
  }

  btn.addEventListener('click', () => {
    const user = getUser();
    const [first, ...rest] = (user?.name||'Guest User').split(' ');
    const params = {
      merchant_id: cfg.merchant_id,
      merchant_key: cfg.merchant_key,
      return_url: cfg.return_url,
      cancel_url: cfg.cancel_url,
      notify_url: cfg.notify_url,
      name_first: first || '',
      name_last: rest.join(' ') || '',
      email_address: user?.email || cfg.email_address,
      amount: cfg.amount,
      item_name: cfg.item_name
    };
    const url = buildUrl(params);
    window.open(url, '_blank');
  });
})();


// Subscribe form (visual confirmation only)
(function () {
  const form = document.getElementById('subscribe-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const email = String(data.get('email')||'').trim();
    if (!email) return;
    alert('Thanks! You are subscribed.');
    form.reset();
  });
})();

// Pre-register form handler
(function () {
  const form = document.getElementById('preregister-form');
  if (!form) return;
  const messageEl = document.getElementById('preregister-message');

  function showMessage(message, type) {
    if (!messageEl) return;
    messageEl.textContent = message;
    messageEl.className = `form-message ${type}`;
    messageEl.hidden = false;
  }

  function setLoading(loading) {
    const btn = form.querySelector('button[type="submit"]');
    const btnText = btn?.querySelector('.btn-text');
    const btnLoader = btn?.querySelector('.btn-loader');
    if (btn) {
      btn.disabled = loading;
      if (btnText) btnText.hidden = loading;
      if (btnLoader) btnLoader.hidden = !loading;
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name')||'').trim();
    const email = String(data.get('email')||'').trim();
    const phone = String(data.get('phone')||'').trim();
    const cabin = String(data.get('cabin')||'');
    const guests = String(data.get('guests')||'');
    const notes = String(data.get('notes')||'').trim();
    const consent = data.get('consent');

    if (!name || !email || !phone || !consent) {
      showMessage('Please fill in all required fields and accept the privacy policy.', 'error');
      return;
    }

    setLoading(true);
    showMessage('', 'success');

    // In a real app, you'd send this to your backend API
    // For now, we'll simulate a submission
    setTimeout(() => {
      setLoading(false);
      showMessage('Thank you! Your pre-registration has been submitted. We\'ll contact you soon!', 'success');
      form.reset();
      
      // Scroll to message
      messageEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1500);

    // TODO: Replace with actual API call
    // try {
    //   const response = await fetch('http://localhost:3000/api/preregister', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ name, email, phone, cabin, guests, notes })
    //   });
    //   const result = await response.json();
    //   if (result.success) {
    //     showMessage('Thank you! Your pre-registration has been submitted.', 'success');
    //     form.reset();
    //   } else {
    //     showMessage(result.message || 'Submission failed. Please try again.', 'error');
    //   }
    // } catch (error) {
    //   showMessage('Connection error. Please try again later.', 'error');
    // }
  });
})();

// Image loading animation
(function () {
  const images = document.querySelectorAll('img');
  images.forEach((img) => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('loaded'));
      img.addEventListener('error', () => img.classList.add('loaded')); // Still show even if error
    }
  });
})();

// Scroll-triggered animations
(function () {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        // Mark section as visible
        const section = entry.target.closest('.section');
        if (section) section.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all elements with animation classes
  document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in, .animate-on-scroll').forEach((el) => {
    observer.observe(el);
  });

  // Also observe sections
  document.querySelectorAll('.section').forEach((section) => {
    observer.observe(section);
  });
})();

// Header scroll effect
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });
})();

// Smooth scroll for anchor links
(function () {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#!') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
})();

// Parallax effect for hero images (subtle)
(function () {
  const heroMedia = document.querySelector('.hero-media');
  if (!heroMedia) return;
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    heroMedia.style.transform = `translateY(${rate}px)`;
  });
})();

// Countdown number animation
(function () {
  const countdownItems = document.querySelectorAll('.cd-item span');
  countdownItems.forEach((item) => {
    let lastValue = item.textContent;
    const observer = new MutationObserver(() => {
      if (item.textContent !== lastValue) {
        item.style.animation = 'none';
        setTimeout(() => {
          item.style.animation = 'pulse 0.5s ease';
        }, 10);
        lastValue = item.textContent;
      }
    });
    observer.observe(item, { childList: true, characterData: true });
  });
})();



