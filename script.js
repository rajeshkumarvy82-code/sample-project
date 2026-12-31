const form = document.getElementById('call-back');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  openEmail();
});

// The website has no server, so the customer sends the request from their own email app.
function openEmail() {
  const lines = [
    `Name: ${form.elements.name.value}`,
    `Phone number: ${form.elements.phone.value}`,
    `Best time to call: ${form.elements.time.value}`,
  ];
  const subject = encodeURIComponent('Please call me back');
  const body = encodeURIComponent(lines.join('\r\n'));
  window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
}
