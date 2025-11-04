function validateForm() {
  let fullName = document.getElementById("fullName").value.trim();
  let email = document.getElementById("email").value.trim();
  let address = document.getElementById("address").value.trim();
  let country = document.getElementById("country").value;
  let dob = document.getElementById("dob").value;
  let age = document.getElementById("age").value;
  let terms = document.getElementById("terms").checked;

  let genderSelected = document.querySelector('input[name="gender"]:checked');

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let namePattern = /^[A-Za-z\s.]+$/;

  if (fullName === "") {
    alert("Full Name is required");
    return;
  }

  if (!namePattern.test(fullName)) {
    alert("Full Name must contain Alphabets only");
    return;
  }
  if (email === "") {
    alert("Email is required");
    return;
  }

  if (!emailPattern.test(email)) {
    alert("Enter a valid email");
    return;
  }

  if (address === "") {
    alert("Address is required");
    return;
  }

  if (country === "") {
    alert("Please select a country");
    return;
  }

  if (!genderSelected) {
    alert("Please select your gender");
    return;
  }

  if (!terms) {
    alert("You must accept the Terms & Conditions");
    return;
  }

  if (dob === "") {
    alert("Date of Birth is required");
    return;
  }

  if (age === "" || age <= 0) {
    alert("Please enter a valid age");
    return;
  }

  alert("Form submitted successfully!!");
}
