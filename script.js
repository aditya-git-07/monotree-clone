// Vanilla JS for interactivity: mobile menu, language toggle, carousel, cookie consent

document.addEventListener('DOMContentLoaded', function(){
  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobilePanel = document.getElementById('mobilePanel');
  let menuOpen = false;
  menuBtn && menuBtn.addEventListener('click', function(){
    menuOpen = !menuOpen;
    menuBtn.setAttribute('aria-expanded', menuOpen);
    mobilePanel.setAttribute('aria-hidden', String(!menuOpen));
    mobilePanel.style.display = menuOpen ? 'block' : 'none';
  });

  // Language dropdown
  const langToggle = document.getElementById('langToggle');
  if(langToggle){
    const list = langToggle.querySelector('.lang-list');
    let open = false;
    const close = () => { open = false; list.setAttribute('aria-hidden', 'true'); langToggle.setAttribute('aria-expanded','false'); list.style.display='none'; }
    const show = () => { open = true; list.setAttribute('aria-hidden', 'false'); langToggle.setAttribute('aria-expanded','true'); list.style.display='block'; }
    langToggle.addEventListener('click', function(e){ e.stopPropagation(); open ? close() : show(); });
    window.addEventListener('click', close);
  }

  // Cookie banner
  const cookieBanner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('acceptCookies');
  const rejectBtn = document.getElementById('rejectCookies');
  const cookieAccepted = localStorage.getItem('mt_cookie_accepted') === '1';
  if(!cookieAccepted){
    cookieBanner.hidden = false;
  }
  acceptBtn && acceptBtn.addEventListener('click', function(){
    localStorage.setItem('mt_cookie_accepted','1');
    cookieBanner.hidden = true;
  });
  rejectBtn && rejectBtn.addEventListener('click', function(){
    localStorage.setItem('mt_cookie_accepted','0');
    cookieBanner.hidden = true;
  });

  // Carousel
  const carousel = document.getElementById('carousel');
  const track = document.getElementById('track');
  const slides = Array.from(track.querySelectorAll('.slide'));
  const dotsContainer = document.getElementById('dots');
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  let index = 0;
  let autoplay = true;
  let autoplayId = null;
  const delay = 4500;

  function goTo(i){
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
  }
  function updateDots(){
    dotsContainer.innerHTML = '';
    slides.forEach((s, i) => {
      const btn = document.createElement('button');
      if(i === index) btn.classList.add('active');
      btn.addEventListener('click', () => { goTo(i); reset(); });
      btn.setAttribute('aria-label', 'Go to slide '+(i+1));
      dotsContainer.appendChild(btn);
    });
  }
  function next(){ goTo(index+1); }
  function prev(){ goTo(index-1); }
  function reset(){
    if(autoplayId) clearInterval(autoplayId);
    autoplayId = setInterval(() => next(), delay);
  }

  updateDots();
  goTo(0);
  reset();

  nextBtn && nextBtn.addEventListener('click', function(){ next(); reset(); });
  prevBtn && prevBtn.addEventListener('click', function(){ prev(); reset(); });

  // keyboard nav
  window.addEventListener('keydown', function(e){
    if(e.key === 'ArrowLeft') { prev(); reset(); }
    if(e.key === 'ArrowRight') { next(); reset(); }
  });

  // touch swipe
  let startX = 0, endX = 0;
  track.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
  track.addEventListener('touchmove', function(e){ endX = e.touches[0].clientX; }, {passive:true});
  track.addEventListener('touchend', function(){
    const diff = startX - endX;
    if(Math.abs(diff) > 40){
      if(diff > 0) next(); else prev();
      reset();
    }
    startX = endX = 0;
  });

  // make sure carousel keeps correct size on resize
  window.addEventListener('resize', function(){ track.style.transition = 'none'; goTo(index); setTimeout(()=>track.style.transition='',100); });

});
