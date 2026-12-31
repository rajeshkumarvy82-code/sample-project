# Plan: show our popular trips

This plan delivers the requirement "Show our popular trips", as the client approved it.

## Approach

Add a "Popular trips" part at the end of the home page, below the "Call me back" form. It shows three trips. The customer can choose the length of the trip, and can ask about each trip by email.

Everything that is on the page now stays as it is. No new page, server or library is needed.

## Pull requests

The work is split into two pull requests. Merge them in this order, because the second one builds on the first.

| Order | Pull request | What the customer gets | Files |
|---|---|---|---|
| 1 | Show three popular trips | They see the name, the number of days and a short text for each trip | `index.html`, `style.css` |
| 2 | Choose the length and ask about a trip | They can show only short or long trips, and ask about one by email | `index.html`, `style.css`, `script.js` |

QA starts after both are merged.

## Pull request 1: Show three popular trips

**1. In `index.html`,** add this directly after `</section>`, and before `</main>`:

```html

    <section id="trips" class="trips">
      <h2>Popular trips</h2>
      <article class="trip">
        <h3>Weekend in Jaipur</h3>
        <p class="days">3 days</p>
        <p>Forts, markets and local food.</p>
      </article>
      <article class="trip">
        <h3>Kerala Backwaters</h3>
        <p class="days">5 days</p>
        <p>Houseboats, beaches and tea gardens.</p>
      </article>
      <article class="trip">
        <h3>Himalayan Villages</h3>
        <p class="days">10 days</p>
        <p>Easy walks, mountain views and homestays.</p>
      </article>
    </section>
```

**2. In `style.css`,** add this at the end:

```css

.trips {
  margin-top: 48px;
}

.trip {
  margin-top: 16px;
  padding: 16px 20px;
  border: 1px solid #d9e2ec;
  border-left: 4px solid #1d4e6b;
  border-radius: 4px;
}

.trip h3 {
  margin: 0;
  font-size: 1.125rem;
  color: #1d4e6b;
}

.trip p {
  margin: 4px 0 0;
}

.trip .days {
  font-weight: 600;
}
```

## Pull request 2: Choose the length and ask about a trip

Start this one after pull request 1 is merged.

**1. In `index.html`,** replace the whole "Popular trips" part, from `<section id="trips"` to its `</section>`, with this:

```html
    <section id="trips" class="trips">
      <h2>Popular trips</h2>
      <label for="length">Length of the trip</label>
      <select id="length">
        <option value="all">All trips</option>
        <option value="short">Up to 5 days</option>
        <option value="long">More than 5 days</option>
      </select>
      <article class="trip" data-days="3">
        <h3 id="jaipur">Weekend in Jaipur</h3>
        <p class="days">3 days</p>
        <p>Forts, markets and local food.</p>
        <a class="button" href="mailto:hello@example.com?subject=Question%20about%20Weekend%20in%20Jaipur" aria-describedby="jaipur">Ask about this trip</a>
      </article>
      <article class="trip" data-days="5">
        <h3 id="kerala">Kerala Backwaters</h3>
        <p class="days">5 days</p>
        <p>Houseboats, beaches and tea gardens.</p>
        <a class="button" href="mailto:hello@example.com?subject=Question%20about%20Kerala%20Backwaters" aria-describedby="kerala">Ask about this trip</a>
      </article>
      <article class="trip" data-days="10">
        <h3 id="himalaya">Himalayan Villages</h3>
        <p class="days">10 days</p>
        <p>Easy walks, mountain views and homestays.</p>
        <a class="button" href="mailto:hello@example.com?subject=Question%20about%20Himalayan%20Villages" aria-describedby="himalaya">Ask about this trip</a>
      </article>
    </section>
```

**2. In `style.css`,** add this at the end:

```css

.trips label {
  display: block;
}

.trips select {
  width: 100%;
  max-width: 360px;
  padding: 10px 12px;
  font: inherit;
  color: inherit;
  background: #ffffff;
  border: 1px solid #52606d;
  border-radius: 4px;
}
```

**3. In `script.js`,** add this at the end:

```js

const lengthOfTrip = document.getElementById('length');

function showTrips() {
  for (const trip of document.querySelectorAll('.trip')) {
    const isShort = Number(trip.dataset.days) <= 5;
    trip.hidden = lengthOfTrip.value !== 'all' && isShort !== (lengthOfTrip.value === 'short');
  }
}

lengthOfTrip.addEventListener('change', showTrips);
showTrips(); // After a refresh, some browsers keep the earlier choice.
```

## How to test in QA

1. Open `index.html` in a browser. If it is already open, press Ctrl + F5.
2. Check that "Popular trips" is below the "Call me back" form, and that the form and the "Contact us" button still work.
3. Check the three trips and their order: Weekend in Jaipur (3 days), Kerala Backwaters (5 days), Himalayan Villages (10 days).
4. "Length of the trip" should start with "All trips".
5. Choose "Up to 5 days". Only Jaipur and Kerala should stay.
6. Choose "More than 5 days". Only Himalayan Villages should stay.
7. Choose "All trips". All three should come back.
8. Click "Ask about this trip" for each trip. An email to the same address as "Contact us" should open, with a subject such as "Question about Weekend in Jaipur".
9. Make the browser window narrow, like a phone. The trips should be easy to read and use.

## Date

Live before 31 January 2027 (meeting, 31 December 2026).

## Not included

- No Goa trip, no prices, no photos and no moving photo show (meeting, 31 December 2026).

## Risks

- The trips are written in the page. If a trip changes, the team has to change the page.
- The customer must have an email app on their phone or computer. If not, nothing opens.
