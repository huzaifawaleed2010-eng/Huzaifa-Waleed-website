// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const navbar = document.getElementById('navbar');
menuBtn?.addEventListener('click', () => {
  navbar.classList.toggle('active');
  menuBtn.classList.toggle('fa-bars');
  menuBtn.classList.toggle('fa-xmark');
});

// Close mobile menu after selecting a section
navbar?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuBtn.classList.add('fa-bars');
    menuBtn.classList.remove('fa-xmark');
  });
});

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle?.querySelector('i');

// 1. التحقق من المود المحفوظ مسبقاً عند تحميل الصفحة
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
} else {
  if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
}

// 2. تفعيل الزر لتغيير وحفظ المود
themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  
  if (isLight) {
    localStorage.setItem('theme', 'light');
    if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
  } else {
    localStorage.setItem('theme', 'dark');
    if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
  }
});

// Navigation active section (الكود القديم الخاص بك كما هو)
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.navbar a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

// Contact form using Formspree. Keep your existing endpoint here.
const contactForm = document.getElementById('contact-form');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalIcon = modal?.querySelector('.modal-icon');
const modalClose = document.getElementById('modal-close');
const formspreeAction = 'https://formspree.io/f/xzdqdbkn';

function showModal(title, message, iconClass = 'fa-circle-info') {
  if (!modal) return;
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  if (modalIcon) modalIcon.className = `fa-solid ${iconClass} modal-icon`;
  modal.classList.add('active');
}
function closeModal(){ modal?.classList.remove('active'); }
modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

contactForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  try {
    const response = await fetch(formspreeAction, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('Form submission failed');
    showModal('تم الإرسال!', 'وصلت رسالتك بنجاح. شكرًا على التواصل.', 'fa-circle-check');
    contactForm.reset();
  } catch {
    showModal('لم يتم الإرسال', 'حدثت مشكلة أثناء إرسال الرسالة. حاول مرة أخرى لاحقًا.', 'fa-circle-xmark');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

