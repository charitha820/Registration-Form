document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent actual form submission

  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Name validation
  if (name.length < 5) {
    alert("Name must be at least 5 characters long.");
    return;
  }

  // Email validation
  if (!email.includes("@")) {
    alert("Enter a valid email address.");
    return;
  }

  // Phone number validation
  if (phone.length !== 10 || isNaN(phone) || phone === "1234567890") {
    alert("Enter a valid 10-digit phone number (not 1234567890).");
    return;
  }
  // Password validation
  if (password.length < 8) {
    // alert("Password must be at least 8 characters long.");
    return;
  }

  if (password.toLowerCase() === "password" || password.toLowerCase() === name.toLowerCase()) {
    alert("Password is too weak. Don’t use your name or 'password'.");
    return;
  }

  // Confirm password validation
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  alert("Form submitted successfully!");
});
