const form = document.getElementById('call-back');

const phoneProblem = document.getElementById('phone-problem');
const thankYou = document.getElementById('thank-you');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  phoneProblem.textContent = '';
  thankYou.textContent = '';

  if (!isPhoneNumber(form.elements.phone.value)) {
    phoneProblem.textContent = 'Please enter a 10-digit phone number.';
    form.elements.phone.focus();
    return;
  }
  openEmail();
  thankYou.textContent = 'Thank you! Please press Send in your email, and we will call you back.';
});

// Ten digits. Spaces, and +91 in front, are fine.
function isPhoneNumber(text) {
  return /^(\+91)?\d{10}$/.test(text.replace(/\s/g, ''));
}

// The website has no server, so the customer sends the request from their own email app.
function openEmail() {
  const lines = [
    `Name: ${form.elements.name.value}`,
    `Phone number: ${form.elements.phone.value}`,
    `Best time to call: ${form.elements.time.value}`,
    `Language of the call: ${form.elements.language.value}`,
  ];
  const subject = encodeURIComponent('Please call me back');
  const body = encodeURIComponent(lines.join('\r\n'));
  window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
}
