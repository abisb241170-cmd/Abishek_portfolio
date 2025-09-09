// Show alert when clicking "Say Hi"

function showMessage() {

  alert("Hi 👋, thanks for visiting my portfolio!");

}

// Handle form submission

function submitForm(event) {

  event.preventDefault(); // prevent page reload

  // Show success message

  document.getElementById("formMessage").innerText =

    "Thank you! Your message has been sent ✅";

  // Clear form fields after submit

  const form = event.target;

  form.reset();

}