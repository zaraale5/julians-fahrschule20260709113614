"use strict";
// ================== MOBILE NAV TOGGLE ==========================
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    if (isOpen) {
      navMenu.querySelector('a').focus();
    }
  });
}

// ================== SMOOTH SCROLL FOR ANCHORS ===================
const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
for (const link of links) {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      setTimeout(() => target.removeAttribute('tabindex'), 520);
    }
  });
}

// ================ SCROLL-TRIGGERED FADE-IN ======================
const fadeEls = document.querySelectorAll('.fade-in');
const observerOpts = {
  threshold: 0.2
};
const onIntersect = (entries, obs) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  })
};
const fadeObserver = window.IntersectionObserver ? new IntersectionObserver(onIntersect, observerOpts) : null;
if(fadeObserver) {
  fadeEls.forEach(el => fadeObserver.observe(el));
} else {
  // Fallback (JS not needed for visibility if no IntersectionObserver)
  fadeEls.forEach(el => el.classList.add('visible'));
}

// =============== STICKY NAV PROGRESS BAR =======================
const progBar = document.querySelector('.progress-bar');
window.addEventListener('scroll', () => {
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scroll = window.scrollY;
  if (progBar) {
    progBar.style.width = docHeight ? `${Math.min(100, ((scroll / docHeight)*100))}%` : '0%';
  }
});

// =============== FAQ ACCORDION ================================
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(btn => {
  btn.addEventListener('click', function() {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    faqQuestions.forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      document.getElementById(b.getAttribute('aria-controls')).classList.remove('active');
    });
    if (!expanded) {
      this.setAttribute('aria-expanded', 'true');
      document.getElementById(this.getAttribute('aria-controls')).classList.add('active');
    }
  });
  btn.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      btn.click();
    }
  });
});

// ================= CONTACT FORM VALIDATION ====================
const form = document.querySelector('.contact-form');
if(form){
  form.addEventListener('submit', function(e){
    let valid = true;
    form.querySelectorAll('input[required], textarea[required]').forEach(field => {
      if(!field.value.trim()){
        field.setAttribute('aria-invalid','true');
        valid = false;
      } else {
        field.removeAttribute('aria-invalid');
      }
    });
    if(!valid){
      e.preventDefault();
      form.querySelector('[aria-invalid]')?.focus();
    }
  });
}

// ================= TEXT SIZE RESIZE CONTROLS =================
const htmlEl = document.documentElement;
const btnBigger = document.getElementById('text-bigger');
const btnSmaller = document.getElementById('text-smaller');
const btnReset = document.getElementById('text-reset');
if(btnBigger && btnSmaller && btnReset){
  btnBigger.addEventListener('click',()=>{
    htmlEl.classList.remove('text-smaller');
    htmlEl.classList.add('text-bigger');
  });
  btnSmaller.addEventListener('click',()=>{
    htmlEl.classList.remove('text-bigger');
    htmlEl.classList.add('text-smaller');
  });
  btnReset.addEventListener('click',()=>{
    htmlEl.classList.remove('text-smaller');
    htmlEl.classList.remove('text-bigger');
  });
}

// ================ FOCUS VISIBLE POLYFILL (NO FOCUS OUTLINE ON POINTER) =============
(function() {
  let hadKeyboardEvent = false;
  function showFocus(e){
    if(e.key=='Tab'||e.key=='ArrowUp'||e.key=='ArrowDown'||e.key=='ArrowLeft'||e.key=='ArrowRight'){ hadKeyboardEvent=true; }
  }
  function handleFocus(e){
    if(hadKeyboardEvent) e.target.classList.add('focus-visible');
  }
  function handleBlur(e){ e.target.classList.remove('focus-visible'); }
  document.addEventListener('keydown', showFocus, true);
  document.addEventListener('focusin', handleFocus, true);
  document.addEventListener('focusout', handleBlur, true);
})();
