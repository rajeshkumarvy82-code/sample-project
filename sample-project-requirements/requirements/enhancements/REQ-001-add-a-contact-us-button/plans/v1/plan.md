# Plan: "Contact us" button on the home page

This plan delivers the approved requirement for the "Contact us" button.

## Approach

Add an email link below the "About us" text and style it as a button. No new page, server or library is needed.

## Files to change

| File | Change |
|---|---|
| `index.html` | Add the button |
| `style.css` | Add the button's style |

## Changes

**1. In `index.html`,** add this line after the "About us" paragraph, just before `</section>`:

```html
      <a class="button" href="mailto:hello@example.com">Contact us</a>
```

**2. In `style.css`,** add this at the end:

```css

.button {
  display: inline-block;
  margin-top: 8px;
  padding: 12px 24px;
  color: #ffffff;
  background: #1d4e6b;
  border-radius: 4px;
  text-decoration: none;
}

.button:hover,
.button:focus {
  background: #163c53;
}
```

## How to test

1. Open `index.html` in a browser.
2. Check that the "Contact us" button is below the "About us" text, in the same blue as the top of the page.
3. Click the button. A new email to hello@example.com should start.
4. Make the browser window narrow, like a phone. The button should still be easy to read and click.

## Risks

- The button needs an email program on the visitor's device. A contact form would avoid this, but it is not part of this requirement.
