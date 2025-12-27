// underline متحركة للتبويب النشط
function initNavUnderline() {
    const nav = document.querySelector('.nav');
    const links = document.querySelectorAll('.nav-links a');
    const underline = document.createElement('span');
    underline.className = 'nav-underline';
    nav.appendChild(underline);
  
    function moveUnderline(el) {
      const rect = el.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      underline.style.width = rect.width + 'px';
      underline.style.transform = `translateX(${rect.left - navRect.left}px) translateY(${rect.height + 6}px)`;
    }
  
    const active = document.querySelector('.nav-links a.active') || links[0];
    if (active) moveUnderline(active);
  
    links.forEach(link => {
      link.addEventListener('mouseenter', () => moveUnderline(link));
      link.addEventListener('mouseleave', () => moveUnderline(active));
    });
  }
  
  // فتح وإغلاق قائمة الموبايل
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }
  
  // إظهار البطاقات عند التمرير
  function initRevealOnScroll() {
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
  
    cards.forEach(c => observer.observe(c));
  }
  
  document.addEventListener('DOMContentLoaded', () => {
    initNavUnderline();
    initMobileNav();
    initRevealOnScroll();
  });
  