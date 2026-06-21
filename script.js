// ---------- QUIZ ----------
const quizData = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Mode", "None of these"],
    answer: 0
  },
  {
    question: "Which property is used to change text color in CSS?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: 2
  },
  {
    question: "Which JS method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const scoreDisplay = document.getElementById('scoreDisplay');

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = `Q${currentQuestion + 1}: ${current.question}`;
  optionsEl.innerHTML = '';
  feedbackEl.textContent = '';
  nextBtn.style.display = 'none';

  current.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.classList.add('option-btn');
    btn.addEventListener('click', () => checkAnswer(index, btn));
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selectedIndex, btnEl) {
  const correct = quizData[currentQuestion].answer;
  const allBtns = document.querySelectorAll('.option-btn');
  allBtns.forEach(b => b.disabled = true);

  if (selectedIndex === correct) {
    feedbackEl.textContent = 'Correct!';
    feedbackEl.style.color = 'green';
    score++;
  } else {
    feedbackEl.textContent = 'Wrong answer.';
    feedbackEl.style.color = 'red';
    btnEl.style.background = '#f8d7da';
  }
  nextBtn.style.display = 'inline-block';
}

nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    questionEl.textContent = 'Quiz Complete!';
    optionsEl.innerHTML = '';
    feedbackEl.textContent = '';
    nextBtn.style.display = 'none';
    scoreDisplay.textContent = `Your score: ${score} / ${quizData.length}`;
  }
});

loadQuestion();

// ---------- API FETCH (JOKE GENERATOR) ----------
const jokeBtn = document.getElementById('getJokeBtn');
const jokeText = document.getElementById('jokeText');

jokeBtn.addEventListener('click', fetchJoke);

async function fetchJoke() {
  jokeText.textContent = 'Loading...';
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    jokeText.textContent = `${data.setup} — ${data.punchline}`;
  } catch (error) {
    jokeText.textContent = 'Failed to fetch joke. Try again.';
    console.error('Error fetching joke:', error);
  }
}