document.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("detailsContainer");

  // ✅ Get data properly
  const data = JSON.parse(localStorage.getItem("selectedEvent"));

  // ❌ If no data
  if (!data) {
    container.innerHTML = "<h2>Event not found</h2>";
    return;
  }

  // ✅ Render UI
  container.innerHTML = `
    <img src="${data.img}" class="details-img">

    <div class="details-content">
      <h2>${data.title}</h2>
      <p>A premier ${data.type} showcasing excellence and creativity.</p>

      <button class="btn-primary" onclick="bookNow()">📞 Call Now</button>
      <button class="btn-primary" onclick="enquiry()">Enquiry Form</button>

      <p>
        Join us for an unforgettable ${data.type}. Experience world-class planning,
        seamless execution, and premium venues in ${data.location}.
      </p>

      <h3>Services Included</h3>
      <ul>
        <li>✔ Professional Planning</li>
        <li>✔ Creative Design</li>
        <li>✔ Guest Management</li>
        <li>✔ On-site Coordination</li>
      </ul>

      <h3>Event Highlights</h3>
      <div class="highlight-grid">
        <div class="highlight-card">500+ Attendees</div>
        <div class="highlight-card">30+ Speakers</div>
        <div class="highlight-card">2-Day Event</div>
        <div class="highlight-card">${data.venue}</div>
      </div>

      <h3>Sample Pricing</h3>
      <p>Budget Range: ${data.budget}</p>

      <button class="btn-primary" onclick="goBooking()">Book This Event</button>
    </div>
  `;
});


// ================= FUNCTIONS =================

function bookNow() {
  alert("Calling support...");
}

function enquiry() {
  window.location.href = "enquiryform.html";
}

function goBooking() {
  window.location.href = "bookyourevent.html";
}