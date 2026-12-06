const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(loginForm);
  const email = data.get('email').trim();
  const password = data.get('password').trim();

  if (!email || !password) {
    alert('All form fields must be filled in');
    return;
  }

  console.log({ email, password });
  loginForm.reset();
});
