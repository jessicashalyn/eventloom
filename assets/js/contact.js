document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value
    };

    // Save to localStorage (optional)
    localStorage.setItem("contactData", JSON.stringify(data));

    alert("Message sent successfully!");

    form.reset();
  });

});

// NAVIGATION
function goBooking() {
  window.location.href = "bookyourevent.html";
}