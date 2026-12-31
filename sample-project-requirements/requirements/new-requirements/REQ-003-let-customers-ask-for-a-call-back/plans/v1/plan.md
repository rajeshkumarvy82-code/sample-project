# Plan: let customers ask for a call back

This plan delivers the requirement "Let customers ask for a call back", as the client approved it.

## Approach

Add a small "Call me back" form to the home page, below the "Contact us" button. The website has no server, so the form opens the customer's email app with the message already written. The customer presses Send. It goes to the same address as "Contact us".

No new page, server or library is needed.

## Pull requests

The work is split into two pull requests. Merge them in this order, because the second one builds on the first.

| Order | Pull request | What the customer gets | Files |
|---|---|---|---|
| 1 | Add the "Call me back" form | They can fill in the form, and the email opens | `index.html`, `style.css`, `script.js` (new) |
| 2 | Check the phone number and say thank you | Wrong numbers are stopped, and they see a thank-you message | `index.html`, `style.css`, `script.js` |

QA starts after both are merged.

## Pull request 1: Add the "Call me back" form

**1. In `index.html`,** add this directly below the "Contact us" button:

```html
      <form id="call-back" class="call-back">
        <h3>Call me back</h3>
        <label for="name">Name</label>
        <input id="name" name="name" autocomplete="name" maxlength="100" required>
        <label for="phone">Phone number</label>
        <input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="20" required>
        <label for="time">Best time to call</label>
        <select id="time" name="time" required>
          <option value="">Choose a time</option>
          <option>Morning</option>
          <option>Afternoon</option>
        </select>
        <button class="button" type="submit">Call me back</button>
      </form>
```

**2. In `index.html`,** add this just before `</body>`:

```html
  <script src="script.js"></script>
```

**3. In `style.css`,** add this at the end:

```css

.call-back {
  max-width: 360px;
  margin-top: 32px;
}

.call-back h3 {
  margin: 0 0 8px;
  font-size: 1.125rem;
  color: #1d4e6b;
}

.call-back label {
  display: block;
  margin-top: 12px;
}

.call-back input,
.call-back select {
  width: 100%;
  padding: 10px 12px;
  font: inherit;
  color: inherit;
  background: #ffffff;
  border: 1px solid #52606d;
  border-radius: 4px;
}

.call-back .button {
  margin-top: 16px;
  font: inherit;
  color: #ffffff;
  border: 0;
  cursor: pointer;
}
```

**4. Create `script.js`:**

```js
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
```

## Pull request 2: Check the phone number and say thank you

Start this one after pull request 1 is merged.

**1. In `index.html`,** add this directly below the phone number box:

```html
        <p id="phone-problem" class="problem" role="alert"></p>
```

**2. In `index.html`,** add this directly below the "Call me back" button of the form:

```html
        <p id="thank-you" role="status"></p>
```

**3. In `style.css`,** add this at the end:

```css

.call-back p {
  margin: 8px 0 0;
}

.call-back p:empty {
  display: none;
}

.call-back .problem {
  font-weight: 600;
}
```

**4. In `script.js`,** replace the part that starts with `form.addEventListener` and ends with `});` with this:

```js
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
```

## How to test in QA

1. Open `index.html` in a browser.
2. Check that the "Call me back" form is below the "Contact us" button, and that the "Contact us" button still works.
3. Click "Call me back" with nothing filled in. The browser should ask for the name.
4. Fill in a name and a time, and the phone number `98765432`. You should see "Please enter a 10-digit phone number." and no email should open.
5. Change the phone number to `98765 43210`. An email should open with the name, the phone number and the time. The page should show the thank-you message.
6. Try `+91 98765 43210`. It should work too.
7. Check that the only times are Morning and Afternoon.
8. Make the browser window narrow, like a phone. The form should be easy to read and use.

## Date

Live before 20 January 2027 (meeting, 31 December 2026).

## Risks

- The customer must have an email app on their phone or computer. If not, nothing opens. A form that sends by itself would need a server.
- The page cannot see if the customer really pressed Send.
- The check only counts the digits. It cannot know if the number is real.
