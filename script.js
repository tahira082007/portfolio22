const form = document.getElementById('contactForm');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // prevent page reload

  const formData = new FormData(form);

  fetch(form.action, {
    method: form.method,
    body: formData,
    headers: { 'Accept': 'application/json' }
  })
  .then(response => {
    if (response.ok) {
      alert("Message sent successfully!");
      form.reset();
    } else {
      alert("Oops! There was a problem sending your message.");
    }
  })
  .catch(error => alert("Oops! There was a problem sending your message."));
});
