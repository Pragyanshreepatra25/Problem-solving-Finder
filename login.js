document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const enteredEmail = document.getElementById("loginEmail").value.trim();
  const enteredPassword = document.getElementById("loginPassword").value;

  const storedEmail = localStorage.getItem("userEmail");
  const storedPassword = localStorage.getItem("userPassword");

  if (enteredEmail === storedEmail && enteredPassword === storedPassword) {
    alert("Login successful!");
    localStorage.setItem("loggedIn", "true");
    window.location.href = "search.html";
  } else {
    alert("Invalid email or password.");
  }
});
