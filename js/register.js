// Redirect to login
function goToLogin() {
  window.location.href = "login.html"; // Will create later
}

// Registration Logic
const form = document.getElementById("registerForm");
const popup = document.getElementById("popup");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!email || !password || !confirmPassword) {
    showPopup("Please fill all fields");
    return;
  }

  if (password !== confirmPassword) {
    showPopup("Passwords do not match");
    return;
  }

  // Save in localStorage
  const user = { email, password };
  localStorage.setItem("user", JSON.stringify(user));

  showPopup("Registration Successful!");

  setTimeout(() => {
    popup.style.display = "none";
    window.location.href = "login.html";
  }, 1500);
});

// Popup Message
function showPopup(message) {
  popup.innerText = message;
  popup.style.display = "block";

  setTimeout(() => {
    popup.style.display = "none";
  }, 2000);
}
