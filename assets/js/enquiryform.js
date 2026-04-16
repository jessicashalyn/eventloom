const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "22d7379c-2b48-47b7-a10d-f0df0ecef191");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("✅ Success! Your enquiry has been sent.");
            form.reset();
        } else {
            alert("❌ Error: " + data.message);
        }

    } catch (error) {
        alert("⚠️ Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// NAVIGATION
function goBooking() {
  window.location.href = "bookyourevent.html";
}