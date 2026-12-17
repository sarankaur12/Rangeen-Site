// Contact form: sends to Web3Forms without leaving the page.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var key = form.querySelector('[name="access_key"]').value;
    if (!key || key.indexOf('YOUR_') === 0) {
      status.textContent = 'Form is not connected yet. Add your Web3Forms access key in index.html.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Sending...';
    fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success) {
          form.reset();
          status.textContent = "Thank you! Your message is in, and I'll be in touch soon.";
        } else {
          throw new Error(data.message || 'Something went wrong');
        }
      })
      .catch(function () {
        status.textContent = 'Something went wrong. Please try again, or email saran@rangeen.events.';
      })
      .then(function () { button.disabled = false; });
  });
})();
