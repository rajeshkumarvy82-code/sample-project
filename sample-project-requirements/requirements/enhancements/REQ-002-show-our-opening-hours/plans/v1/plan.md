# Plan: show the opening hours on the home page

This plan delivers REQ-002, "Show our opening hours", as the client approved it in version 2.

## Approach

Add a small "Opening hours" block to the home page, directly below the "About us" text. It is plain text on the page. No new page, server or library is needed.

The "Contact us" button from REQ-001 stays, and moves down to below the opening hours.

## Files to change

| File | Change |
|---|---|
| `index.html` | Add the heading and the three lines of opening hours |
| `style.css` | Add the style of the block |

## Changes

**1. In `index.html`,** add this after the "About us" paragraph, just before the "Contact us" button:

```html
      <div class="hours">
        <h3>Opening hours</h3>
        <p>Monday to Friday: 09:30 - 18:00</p>
        <p>Saturday: 09:30 - 13:00</p>
        <p>Sunday: closed</p>
      </div>
```

**2. In `style.css`,** add this at the end:

```css

.hours {
  margin: 24px 0;
}

.hours h3 {
  margin: 0 0 8px;
  font-size: 1.125rem;
  color: #1d4e6b;
}

.hours p {
  margin: 0;
}
```

## How to test

1. Open `index.html` in a browser.
2. Check that the opening hours are directly below the "About us" text.
3. Check that the small heading says exactly "Opening hours", in the same blue as the top of the page.
4. Check the three lines:
   - Monday to Friday: 09:30 - 18:00
   - Saturday: 09:30 - 13:00
   - Sunday: closed
5. Check that there is no red on the page.
6. Make the browser window narrow, like a phone. The hours should be easy to read, with Monday to Friday still on one line.
7. Click the "Contact us" button. It should still start an email.

## Dates

- **Not live before 1 January 2027.** The new opening time of 09:30 starts in January (meeting, 2 January 2027). Until then the office opens at 09:00.
- **Live before 15 January 2027,** when the client's new brochure comes out.

## Risks

- If the office changes its hours, someone must change the page by hand.
- The page does not show special hours for public holidays. They are not part of this requirement.
