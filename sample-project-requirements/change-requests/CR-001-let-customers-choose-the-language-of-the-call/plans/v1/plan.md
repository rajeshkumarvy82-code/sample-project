# Plan: let customers choose the language of the call

This plan delivers the change request CR-001, as the client approved it. It builds on the "Call me back" form from REQ-003.

## Approach

Add one more choice to the "Call me back" form: English or Hindi. The chosen language is also written in the email, so the team knows which language to use when they call.

The rest of the form stays as it is. No new page, server or library is needed.

## Choices we made

The approved document still has five questions for the client. The plan uses these answers. Please confirm them with the client before or during the client review.

| Question | What the plan does |
|---|---|
| Is the language a fourth thing in the form? | Yes. The client asked for it in CR-001 |
| Is the language also written in the email? | Yes. Without it, the team would not see the choice |
| Must the customer choose, or is one already selected? | The customer must choose. If they forget, the browser asks them, as it does for the time |
| What words are shown? | "Language of the call", with "English" and "Hindi" |
| When is it needed? | No date was given. It does not hold up REQ-003 |

## Pull requests

One pull request is enough, because the change is small.

| Order | Pull request | What the customer gets | Files |
|---|---|---|---|
| 1 | Let customers choose the language of the call | They can choose English or Hindi, and the email says which one | `index.html`, `script.js` |

## Pull request 1: Let customers choose the language of the call

**1. In `index.html`,** add this directly below the "Best time to call" list, and above the "Call me back" button of the form:

```html
        <label for="language">Language of the call</label>
        <select id="language" name="language" required>
          <option value="">Choose a language</option>
          <option>English</option>
          <option>Hindi</option>
        </select>
```

**2. In `script.js`,** add this directly below the line with "Best time to call":

```js
    `Language of the call: ${form.elements.language.value}`,
```

`style.css` does not change. The new list looks like the "Best time to call" list.

## How to test in QA

1. Open `index.html` in a browser. If it is already open, press Ctrl + F5.
2. Check that "Language of the call" is below "Best time to call", and that the only languages are English and Hindi.
3. Fill in a name, the phone number `98765 43210` and a time, but no language. Click "Call me back". The browser should ask for the language, and no email should open.
4. Choose Hindi and click again. An email should open with the name, the phone number, the time and "Language of the call: Hindi". The page should show the thank-you message.
5. Do the same with English.
6. Try the phone number `98765432`. You should still see "Please enter a 10-digit phone number."
7. Check that the "Contact us" button still works.
8. Make the browser window narrow, like a phone. The form should be easy to read and use.

## Not included

- The form and the website stay in English. Only the language of the call can be chosen.
- No other languages.

## Risks

- The team needs someone who can call in Hindi, in the morning and in the afternoon.
- The form now asks for four things. A longer form can mean that fewer customers fill it in.
