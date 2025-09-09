// Smooth scroll to sections

function scrollToSection(id) {

  document.getElementById(id).scrollIntoView({ behavior: "smooth" });

}

// Contact form submit

document.querySelector("form").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("Message Sent! I’ll get back to you soon.");

});