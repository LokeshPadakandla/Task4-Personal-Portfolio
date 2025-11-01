// Open Modal
function openForm() {
  document.getElementById("contactForm").style.display = "flex";
}

// Close Modal
function closeForm() {
  document.getElementById("contactForm").style.display = "none";
}

// Form Submission
function openForm() {
  document.getElementById("contactForm").style.display = "flex";
}

function closeForm() {
  document.getElementById("contactForm").style.display = "none";
}

document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("✅ Your message has been sent successfully!");
  closeForm();
});






