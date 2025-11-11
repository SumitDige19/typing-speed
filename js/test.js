const textDisplay = document.getElementById('textDisplay');
const inputArea = document.getElementById('inputArea');
const timeDisplay = document.getElementById('time');
const resetBtn = document.getElementById('resetBtn');
const exitBtn = document.getElementById('exitBtn');

const testText = `Typing is one of the most useful skills in the digital world today. Whether you are a student, a developer, or someone who writes daily emails, typing efficiently saves a lot of time.`;

let timeLeft = 60;
let timer = null;
let started = false;

// Load text to screen
function loadText() {
  textDisplay.innerHTML = '';
  testText.split('').forEach(char => {
    const span = document.createElement('span');
    span.innerText = char;
    textDisplay.appendChild(span);
  });
  inputArea.value = '';
  inputArea.disabled = false;
  inputArea.focus();
  timeLeft = 60;
  timeDisplay.textContent = timeLeft;
  started = false;
}

inputArea.addEventListener('input', () => {
  const textArray = textDisplay.querySelectorAll('span');
  const inputValue = inputArea.value.split('');

  if (!started && inputValue.length > 0) {
    started = true;
    timer = setInterval(() => {
      timeLeft--;
      timeDisplay.textContent = timeLeft;
      if (timeLeft === 0) {
        clearInterval(timer);
        inputArea.disabled = true;
        showResult();
      }
    }, 1000);
  }

  textArray.forEach((char, index) => {
    const typedChar = inputValue[index];
    if (typedChar == null) {
      char.classList.remove('correct','incorrect');
    } else if (typedChar === char.innerText) {
      char.classList.add('correct');
      char.classList.remove('incorrect');
    } else {
      char.classList.add('incorrect');
      char.classList.remove('correct');
    }
  });
});

// Reset button
resetBtn.addEventListener('click', loadText);

// Exit button
exitBtn.addEventListener('click', () => {
  window.location.href = "dashboard.html";
});

// Show final result and save to localStorage
function showResult() {
  let correctChars = document.querySelectorAll('.correct').length;
  let totalTyped = inputArea.value.length;
  let wordsTyped = inputArea.value.trim().split(/\s+/).length;
  let accuracy = ((correctChars / totalTyped) * 100).toFixed(2);
  if (isNaN(accuracy)) accuracy = 0;

  const result = {
    date: new Date().toLocaleString(),
    wpm: wordsTyped,
    accuracy: accuracy,
    mistakes: totalTyped - correctChars
  };

  let scores = JSON.parse(localStorage.getItem('scores')) || [];
  scores.push(result);
  localStorage.setItem('scores', JSON.stringify(scores));

  window.location.href = "dashboard.html";
}

// Initial load
loadText();
