const STORAGE_KEY = 'flashcards-data';

const form = document.getElementById('card-form');
const questionInput = document.getElementById('question-input');
const answerInput = document.getElementById('answer-input');
const frontText = document.getElementById('front-text');
const backText = document.getElementById('back-text');
const card = document.getElementById('flashcard');
const counter = document.getElementById('counter');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const flipBtn = document.getElementById('flip-btn');

const flashcards = [];
let currentIndex = 0;
let isFlipped = false;

function loadCards() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return;
    }

    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      flashcards.splice(0, flashcards.length, ...parsed);
    }
  } catch (error) {
    console.warn('Unable to load flashcards from storage:', error);
  }
}

function saveCards() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(flashcards));
}

function updateCounter() {
  if (!flashcards.length) {
    counter.textContent = '0 / 0';
    return;
  }

  counter.textContent = `${currentIndex + 1} / ${flashcards.length}`;
}

function updateControls() {
  const hasCards = flashcards.length > 0;
  prevBtn.disabled = !hasCards;
  nextBtn.disabled = !hasCards;
  flipBtn.disabled = !hasCards;
}

function renderCard() {
  updateControls();
  updateCounter();

  if (!flashcards.length) {
    frontText.textContent = 'Add your first card';
    backText.textContent = 'Use the form to create a flashcard.';
    card.classList.remove('is-flipped');
    isFlipped = false;
    return;
  }

  const currentCard = flashcards[currentIndex];
  frontText.textContent = currentCard.question;
  backText.textContent = currentCard.answer;
  card.classList.remove('is-flipped');
  isFlipped = false;
}

function addCard(event) {
  event.preventDefault();

  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (!question || !answer) {
    return;
  }

  const newCard = {
    id: Date.now(),
    question,
    answer,
  };

  flashcards.push(newCard);
  currentIndex = flashcards.length - 1;
  saveCards();
  renderCard();
  form.reset();
  questionInput.focus();
}

function showNextCard() {
  if (!flashcards.length) {
    return;
  }

  currentIndex = (currentIndex + 1) % flashcards.length;
  renderCard();
}

function showPrevCard() {
  if (!flashcards.length) {
    return;
  }

  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  renderCard();
}

function flipCard() {
  if (!flashcards.length) {
    return;
  }

  isFlipped = !isFlipped;
  card.classList.toggle('is-flipped', isFlipped);
}

form.addEventListener('submit', addCard);
prevBtn.addEventListener('click', showPrevCard);
nextBtn.addEventListener('click', showNextCard);
flipBtn.addEventListener('click', flipCard);

function init() {
  loadCards();
  renderCard();
}

init();
