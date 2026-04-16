document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("bookingForm");
  const callBtn = document.getElementById("callBtn");

  // ✅ FORM SUBMIT FUNCTIONALITY
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    if (name === "" || phone === "") {
      alert("Please fill all required fields!");
      return;
    }

    alert(`🎉 Thank you ${name}! Your event booking request has been submitted successfully.`);

    form.reset();
  });

  // ✅ CALL BUTTON FUNCTION
  callBtn.addEventListener("click", () => {
    alert("📞 Calling support... Please contact: +91 98765 43210");
  });

});