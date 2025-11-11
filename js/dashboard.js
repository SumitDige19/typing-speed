const logoutBtn = document.querySelector('.logout-btn');
const startBtn = document.querySelector('.start-btn');
const clearBtn = document.querySelector('.clear-btn');
const tableBody = document.querySelector('table tbody');

// Popup
const popup = document.createElement('div');
popup.classList.add('popup');
popup.innerHTML = `
  <div class="popup-content">
    <p>Are you sure you want to logout?</p>
    <div class="popup-buttons">
      <button id="yesBtn">Yes</button>
      <button id="noBtn">No</button>
    </div>
  </div>
`;
document.body.appendChild(popup);

// Show popup
logoutBtn.addEventListener('click', () => popup.style.display = 'flex');
document.addEventListener('click', e => {
  if(e.target.id === 'yesBtn') window.location.href = "login.html";
  if(e.target.id === 'noBtn') popup.style.display = 'none';
});

// Start test
startBtn.addEventListener('click', () => window.location.href = "test.html");

// Clear scores
clearBtn.addEventListener('click', () => {
  localStorage.removeItem('scores');
  loadScores();
});

// Load scores
function loadScores() {
  const scores = JSON.parse(localStorage.getItem('scores')) || [];
  tableBody.innerHTML = '';

  if(scores.length === 0){
    tableBody.innerHTML = `<tr><td colspan="4">No scores yet</td></tr>`;
    return;
  }

  scores.forEach(score => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${score.date}</td>
      <td>${score.wpm}</td>
      <td>${score.accuracy}%</td>
      <td>${score.mistakes}</td>
    `;
    tableBody.appendChild(tr);
  });
}

// Initial load
loadScores();
