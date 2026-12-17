if (Api.getToken()) window.location.replace('/dashboard.html');
const form = document.getElementById('login-form');
const button = form.querySelector('button[type="submit"]');
const passwordInput = document.getElementById('password');
const passwordToggle = form.querySelector('.password-toggle');

passwordToggle.addEventListener('click', () => {
  const showPassword = passwordInput.type === 'password';
  passwordInput.type = showPassword ? 'text' : 'password';
  passwordToggle.setAttribute('aria-pressed', String(showPassword));
  passwordToggle.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
  passwordInput.focus();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (button.disabled) return; // already submitting
  Ui.clearErrors(form);

  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  const errors = {};
  if (!email) errors.email = 'Enter your email.';
  if (!password) errors.password = 'Enter your password.';
  if (Ui.showFieldErrors(form, errors)) return;

  Ui.setBusy(button, true, 'Logging in...');
  try {
    const data = await Api.request('/auth/login', { method: 'POST', body: { email, password } });
    Api.setToken(data.token);
    document.body.classList.add('login-success');
    sessionStorage.setItem('dashboard-login-transition', '1');
    window.setTimeout(() => {
      window.location.href = '/dashboard.html';
    }, 900);
  } catch (err) {
    Ui.showBanner(form, err.message);
    Ui.setBusy(button, false);
  }
});
