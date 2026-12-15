const menu = document.getElementById('menu');
const links = document.getElementById('links');

menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', open ? 'true' : 'false');
});

links.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});

const motionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionOk && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });

  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('in'));
}

const enquiry = document.getElementById('enquiry');
const enquiryForm = document.getElementById('enquiry-form');
const formStatus = document.getElementById('form-status');
const allowedFiles = ['pdf', 'doc', 'docx', 'txt'];

function openEnquiry() {
  enquiry.hidden = false;
  document.body.classList.add('modal-open');
  enquiry.querySelector('input[name="name"]').focus();
}

function closeEnquiry() {
  enquiry.hidden = true;
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('[data-open-enquiry]').forEach((button) => {
  button.addEventListener('click', openEnquiry);
});

document.querySelector('[data-close-enquiry]').addEventListener('click', closeEnquiry);
enquiry.addEventListener('click', (event) => {
  if (event.target === enquiry) closeEnquiry();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !enquiry.hidden) closeEnquiry();
});

enquiryForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  formStatus.className = 'form-status';
  formStatus.textContent = '';

  const data = new FormData(enquiryForm);
  if (String(data.get('_honey') || '').trim()) return;

  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const subject = String(data.get('subject') || '').trim();
  const message = String(data.get('message') || '').trim();
  const file = enquiryForm.attachment.files[0];

  if (!name || !email || !subject || !message || !enquiryForm.confirm.checked) {
    formStatus.classList.add('error');
    formStatus.textContent = 'Please fill the required fields and confirm the details.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.classList.add('error');
    formStatus.textContent = 'Please enter a valid email address.';
    return;
  }
  if (file) {
    const extension = file.name.split('.').pop().toLowerCase();
    if (!allowedFiles.includes(extension) || file.size > 4 * 1024 * 1024) {
      formStatus.classList.add('error');
      formStatus.textContent = 'Attach a PDF, DOC, DOCX or TXT file up to 4 MB.';
      return;
    }
  }

  const payload = new FormData();
  payload.append('name', name);
  payload.append('email', email);
  payload.append('company', String(data.get('company') || '').trim());
  payload.append('phone', `${data.get('code') || ''} ${String(data.get('phone') || '').trim()}`.trim());
  payload.append('subject', subject);
  payload.append('message', message);
  payload.append('_replyto', email);
  payload.append('_subject', `Portfolio enquiry: ${subject}`);
  payload.append('_template', 'table');
  payload.append('_captcha', 'false');
  if (file) payload.append('attachment', file);

  const submit = enquiryForm.querySelector('.send');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  submit.disabled = true;
  formStatus.textContent = 'Sending…';
  try {
    const response = await fetch('https://formsubmit.co/ajax/yadavchandankumar93@gmail.com', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: payload,
      signal: controller.signal
    });
    const result = await response.json().catch(() => ({}));
    const message = String(result.message || '');
    if (/activat/i.test(message)) {
      formStatus.textContent = 'Check yadavchandankumar93@gmail.com and click Activate Form. After that, every enquiry will arrive in that inbox.';
      return;
    }
    if (!response.ok || String(result.success) === 'false') {
      throw new Error(message || 'Could not send');
    }
    enquiryForm.reset();
    formStatus.textContent = 'Sent. Your enquiry is on its way to my inbox.';
  } catch (error) {
    formStatus.classList.add('error');
    formStatus.textContent = 'The enquiry could not be sent. Please try again in a moment.';
  } finally {
    clearTimeout(timer);
    submit.disabled = false;
  }
});
