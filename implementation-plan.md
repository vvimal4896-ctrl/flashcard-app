# Flashcard App Implementation Plan

## 1. HTML structure

Create a simple page layout with these sections:

- A form for adding cards with:
  - a question input
  - an answer input
  - an Add Card button
- A flashcard display area containing:
  - a card container
  - a front face
  - a back face
- A control bar with:
  - a Flip Card button
  - a Previous button
  - a Next button
  - a card counter

Suggested structure:

```html
<div class="app">
  <form id="card-form">
    <input id="question-input" placeholder="Question" />
    <input id="answer-input" placeholder="Answer" />
    <button type="submit">Add Card</button>
  </form>

  <div class="flashcard-container">
    <div class="flashcard-card" id="flashcard">
      <div class="card-face front"></div>
      <div class="card-face back"></div>
    </div>
  </div>

  <div class="controls">
    <button id="prev-btn">Previous</button>
    <span id="counter">0 / 0</span>
    <button id="flip-btn">Flip</button>
    <button id="next-btn">Next</button>
  </div>
</div>
```

## 2. CSS for the flip animation

Apply modern styling with a 3D perspective effect.

Key ideas:

- Use `perspective` on the card wrapper.
- Use `transform-style: preserve-3d` on the card element.
- Hide the back face with `backface-visibility: hidden`.
- Rotate the card on the Y axis when flipped.
- Add rounded corners, soft shadows, spacing, and polished colors.

Example CSS ideas:

```css
.flashcard-container {
  perspective: 1200px;
}

.flashcard-card {
  position: relative;
  width: 320px;
  height: 220px;
  transform-style: preserve-3d;
  transition: transform 0.8s ease;
}

.flashcard-card.is-flipped {
  transform: rotateY(180deg);
}

.card-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  display: grid;
  place-items: center;
  padding: 1rem;
  background: white;
}

.card-face.back {
  transform: rotateY(180deg);
}
```

## 3. JavaScript structure and functions

Use a simple array of flashcard objects.

```js
const flashcards = [];
let currentIndex = 0;
let isFlipped = false;
```

Each flashcard object can look like this:

```js
{
  id: Date.now(),
  question: "What is JavaScript?",
  answer: "A programming language used in web apps."
}
```

Functions to implement:

- `addCard(event)`
  - collects form input
  - creates a new flashcard object
  - pushes it into the array
  - saves data and re-renders
- `renderCard()`
  - displays the current card’s question or answer
- `flipCard()`
  - toggles the card’s flip state
- `showNextCard()`
  - moves to the next card, wrapping around if needed
- `showPrevCard()`
  - moves to the previous card
- `updateCounter()`
  - updates the visible counter like `2 / 5`
- `saveCards()`
  - stores the flashcards array in browser storage
- `loadCards()`
  - restores cards from storage on page load

## 4. Browser localStorage persistence

Use `localStorage` so cards remain after refresh.

Plan:

- Use a storage key such as `flashcards-data`.
- On page load, check whether the key exists.
- If it exists, parse the saved JSON and assign it to the flashcards array.
- After adding a card, save the updated array with `JSON.stringify()`.
- On reload, render the first card if cards exist.

Example pattern:

```js
const STORAGE_KEY = "flashcards-data";

function saveCards() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(flashcards));
}

function loadCards() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    flashcards.push(...parsed);
  }
}
```

## 5. File-by-file checklist

1. Create `index.html`
   - add form fields
   - add flashcard markup
   - add controls

2. Create `styles.css`
   - add layout styles
   - add card styling
   - add 3D flip animation

3. Create `script.js`
   - define the flashcards array
   - add event listeners
   - implement rendering and navigation logic

4. Link the files together
   - connect HTML to CSS and JavaScript

5. Test the app
   - add a few cards
   - flip them
   - navigate between cards
   - refresh the page and confirm persistence

## Recommended implementation order

1. Build the HTML skeleton
2. Style the card and controls
3. Add JavaScript state and rendering
4. Add localStorage saving/loading
5. Test and refine the interaction
