# Frontend Mentor - Advice generator app solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Generate a new piece of advice by clicking the dice icon

### Screenshot

![Advice generator app design preview](./preview.jpg)

### Links

- Solution URL: [Advice Generator Solution](https://www.frontendmentor.io/solutions/advice-generator-app-with-vanilla-javascript-fetch-api-and-css-grid-XqD5JP-0bY)
- Live Site URL: [Advice Generator App](https://fm-advice-gen-app.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Self-hosted `@font-face` (Manrope)
- JavaScript (`fetch` with `async`/`await`)
- [Advice Slip API](https://api.adviceslip.com)

### What I learned

**`fetch` doesn't treat a 404 or 500 as an error.** It only fails by itself when the request can't go through, so I check `res.ok` before reading the data:

```js
const res = await fetch(url);
if (!res.ok) {
  throw new Error(`Request failed: ${res.status}`);
}
```

**Quotation marks can come from CSS.** The API sends plain text, so the marks are added with pseudo-elements and stay in place when the advice changes. `:not(:empty)` hides them until there is something to quote:

```css
.card__text:not(:empty)::before {
  content: open-quote;
}

.card__text:not(:empty)::after {
  content: close-quote;
}
```

**Updated text needs to be announced.** Adding `aria-live="polite"` to the quote tells screen readers to read out new advice when it appears.

### Useful resources

- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) - Reference for making requests and checking responses.
- [MDN: `aria-live`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live) - Reference for announcing content that changes.

## Author

- Frontend Mentor - [@dev-rome](https://www.frontendmentor.io/profile/dev-rome)
- X - [@rome_dev](https://x.com/rome_dev)
- Linkedin - [Jerome-Haynes](https://www.linkedin.com/in/jerome-haynes/)
