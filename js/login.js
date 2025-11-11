// Redirect to Register
function goToRegister() {
  window.location.href = "register.html";
}

// Login Logic
const form = document.getElementById("loginForm");
const popup = document.getElementById("popup");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!email || !password) {
    showPopup("Please fill all fields");
    return;
  }

  if (!storedUser) {
    showPopup("No account found. Please register first.");
    return;
  }

  if (storedUser.email === email && storedUser.password === password) {
    showPopup("Login Successful!");
    setTimeout(() => {
      popup.style.display = "none";
      window.location.href = "dashboard.html"; // Next page after login
    }, 1500);
  } else {
    showPopup("Invalid email or password");
  }
});

// Popup Function
function showPopup(message) {
  popup.innerText = message;
  popup.style.display = "block";
  setTimeout(() => {
    popup.style.display = "none";
  }, 2000);
}
