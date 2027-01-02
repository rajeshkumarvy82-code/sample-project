# Plan: Show popular trips on the home page

This plan delivers REQ-004. It builds on the current home page and its "Call me back" form.

## Approach

We add a new section to `index.html` with the three trips written directly in the HTML. A few lines in `script.js` show or hide trips when the visitor changes the list. Each "Ask about this trip" button is a `mailto:` link that looks like a button, the same way "Contact us" works today. This is the simplest way, because the site has no server and there are only three trips. No library is needed.

## Pull requests

| Order | Pull request | What it gives | Files |
|---|---|---|---|
| 1 | Add the "Popular trips" section | The complete section, with the list to choose by length and the email buttons | `index.html`, `script.js`, `style.css` |

One pull request is enough, because the three changes only make sense together.

## Pull request 1: Add the "Popular trips" section

### `index.html`

Add this new section inside `<main>`, directly after the closing `</section>` of `<section id="about">`. Do not change anything else.

```html
    <section id="trips" class="trips">
      <h2>Popular trips</h2>
      <label for="trip-length">Length of the trip</label>
      <select id="trip-length" autocomplete="off">
        <option value="all" selected>All trips</option>
        <option value="short">Up to 5 days</option>
        <option value="long">More than 5 days</option>
      </select>
      <ul>
        <li class="trip" data-days="3">
          <h3>Weekend in Jaipur</h3>
          <p>3 days</p>
          <p>Forts, markets and local food.</p>
          <a class="button" href="mailto:hello@example.com?subject=Question%20about%20Weekend%20in%20Jaipur">Ask about this trip</a>
        </li>
        <li class="trip" data-days="5">
          <h3>Kerala Backwaters</h3>
          <p>5 days</p>
          <p>Houseboats, beaches and tea gardens.</p>
          <a class="button" href="mailto:hello@example.com?subject=Question%20about%20Kerala%20Backwaters">Ask about this trip</a>
        </li>
        <li class="trip" data-days="10">
          <h3>Himalayan Villages</h3>
          <p>10 days</p>
          <p>Easy walks, mountain views and homestays.</p>
          <a class="button" href="mailto:hello@example.com?subject=Question%20about%20Himalayan%20Villages">Ask about this trip</a>
        </li>
      </ul>
    </section>
```

- `autocomplete="off"` stops the browser from restoring an old choice when the page is reloaded. Without it, the list could show "Up to 5 days" while all three trips are visible.
- The address is the one that "Contact us" uses now.

### `script.js`

Add this at the end of the file. Do not change the code for the "Call me back" form.

```js
const tripLength = document.getElementById('trip-length');
const trips = document.querySelectorAll('.trip');

// "Up to 5 days" includes trips of exactly 5 days.
tripLength.addEventListener('change', () => {
  trips.forEach((trip) => {
    const isShort = Number(trip.dataset.days) <= 5;
    trip.hidden =
      (tripLength.value === 'short' && !isShort) ||
      (tripLength.value === 'long' && isShort);
  });
});
```

### `style.css`

1. The new list should look like the lists in the form. Add `.trips select` to the existing rule for form fields, and keep the rest of that rule as it is:

```css
.call-back input,
.call-back select,
.trips select {
```

2. Add these rules at the end of the file:

```css
.trips {
  margin-top: 48px;
}

.trips label {
  display: block;
}

.trips select {
  max-width: 360px;
}

.trips ul {
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.trip {
  padding: 24px 0;
  border-top: 1px solid #d9e2ec;
}

.trip h3 {
  margin: 0 0 8px;
  font-size: 1.125rem;
  color: #1d4e6b;
}

.trip p {
  margin: 0;
}
```

- Do not set `display` on `.trip`. That would stop the `hidden` attribute from hiding a trip.
- The buttons use the existing `.button` class, so they already have the right blue, `#1d4e6b`.
- The trips are stacked in one column, so no special rules for phones are needed. The page already has the `viewport` setting that phones need.

## How each point is covered

| Approved point | Where |
|---|---|
| 1. Section with the heading "Popular trips" | `index.html`, new section |
| 2. At the end of the page, and everything else stays | `index.html`, after the "About us" section, which contains the "Call me back" form. Nothing is removed. |
| 3. Name, number of days and one sentence | `index.html`, each trip |
| 4. The three trips, shortest first | `index.html`, order of the trips |
| 5. List "Length of the trip" with three choices | `index.html` for the list, `script.js` for showing and hiding trips |
| 6. "All trips" selected and all trips shown at the start | `index.html`, `selected` and `autocomplete="off"`. No trip is hidden at the start. |
| 7. "Ask about this trip" opens an email to the "Contact us" address | `index.html`, `mailto:` link in each trip |
| 8. Trip name in the subject | `index.html`, `subject` in each link |
| 9. Works on phones | `style.css`, one column and a list that fits the screen |
| 10. Same blue | `style.css`, `#1d4e6b` for the trip names, and the existing `.button` class |
| 11. Ready before 31 January 2027 | One small pull request. It must be merged, tested and live by 30 January 2027. |

## How to test in QA

Use a computer and a phone that each have an email app set up.

1. Open the home page and scroll down. You see "Popular trips" below the "Call me back" form. Only the footer is below it.
2. Check the rest of the page. The header, "About us", the opening hours, "Contact us", the "Call me back" form and the footer are all still there.
3. Look at the trips. You see, in this order:
   - "Weekend in Jaipur", 3 days, "Forts, markets and local food."
   - "Kerala Backwaters", 5 days, "Houseboats, beaches and tea gardens."
   - "Himalayan Villages", 10 days, "Easy walks, mountain views and homestays."
4. Look at "Length of the trip". "All trips" is selected.
5. Choose "Up to 5 days". You see only "Weekend in Jaipur" and "Kerala Backwaters".
6. Choose "More than 5 days". You see only "Himalayan Villages".
7. Reload the page. "All trips" is selected again and all three trips are visible.
8. Choose "Up to 5 days", then "All trips". All three trips are visible again, in the same order.
9. Press "Ask about this trip" for each trip. A new email opens each time, to the same address as "Contact us". The subjects are "Question about Weekend in Jaipur", "Question about Kerala Backwaters" and "Question about Himalayan Villages".
10. Compare the blue of the trip names and buttons with the header and the "Contact us" button. It is the same.
11. Open the page on a phone. You can read the trips without scrolling sideways. Repeat steps 5, 6 and 9 there.
12. Press "Contact us". A new email opens, as before.
13. In the "Call me back" form, enter a phone number that is too short, fill in the other fields and send it. You see "Please enter a 10-digit phone number." Then enter a 10-digit number and send it again. An email with the details opens, and the thank-you message appears.

## Risks

- If a visitor has no email app set up, "Ask about this trip" may do nothing. "Contact us" has the same limit today.
- The email address is now written in more places. If it changes, it must be changed in "Contact us", in each trip and in `script.js`.
