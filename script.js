
function toggleMessage() {
  const msg = document.getElementById("message");
  msg.style.display = (msg.style.display === "none") ? "block" : "none";
}

// Simple form validation
function validateForm() {
  const nameField = document.getElementById("nameField");
  const error = document.getElementById("formError");
  if (nameField.value.trim() === "") {
    error.style.display = "block";
    return false;
  }
  error.style.display = "none";
  alert("Form submitted successfully!");
  return true;
}

// Simple image slider
let images = ["palm-tree.jpg", "house.jpg", "woman.jpg"]; 
let current = 0;

function nextImage() {
  const slider = document.getElementById("slider");
  current = (current + 1) % images.length;
  slider.src = images[current];
}
