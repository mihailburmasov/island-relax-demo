const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
  mobileNav.hidden = true;
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
  mobileNav.hidden = isOpen;
  document.body.classList.toggle('menu-open', !isOpen);
});

mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
});

const enquiryDialog = document.getElementById('enquiry-dialog');
const enquiryForm = document.getElementById('enquiry-form');
const enquirySubject = document.getElementById('enquiry-subject');
const enquiryName = document.getElementById('enquiry-name');
const enquiryPhone = document.getElementById('enquiry-phone');
const formStatus = document.getElementById('form-status');
let lastEnquiryTrigger = null;

document.querySelectorAll('[data-enquiry]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    lastEnquiryTrigger = trigger;
    enquiryForm.reset();
    enquirySubject.value = trigger.dataset.enquiry || 'Другое';
    enquiryPhone.setCustomValidity('');
    formStatus.hidden = true;
    enquiryDialog.showModal();
    document.body.classList.add('dialog-open');
    enquiryName.focus();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => enquiryDialog.close());
enquiryDialog.addEventListener('click', (event) => {
  if (event.target === enquiryDialog) enquiryDialog.close();
});
enquiryDialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  enquiryForm.reset();
  formStatus.hidden = true;
  lastEnquiryTrigger?.focus();
});

enquiryPhone.addEventListener('input', () => enquiryPhone.setCustomValidity(''));
enquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const digitCount = enquiryPhone.value.replace(/\D/g, '').length;
  enquiryPhone.setCustomValidity(digitCount >= 10 && digitCount <= 15 ? '' : 'Введите номер телефона из 10–15 цифр.');
  if (!enquiryForm.reportValidity()) return;
  formStatus.hidden = false;
  formStatus.focus();
});

document.getElementById('year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px 30px 0px' });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
}
