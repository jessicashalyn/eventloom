document.addEventListener("DOMContentLoaded", () => {

  // ================= HERO IMAGE =================
  const heroImage = "images/Depth 4, Frame 0.jpg";
  const heroSection = document.querySelector(".hero");
  heroSection.style.background = `url('${heroImage}') no-repeat center/cover`;


  // ================= FEATURES =================
  const features = [
    { title: "Event Planning", desc: "Comprehensive planning from start to finish." },
    { title: "Event Design", desc: "Creative design to match your theme." },
    { title: "Guest Management", desc: "Seamless guest handling." },
    { title: "Promotion & Marketing", desc: "Effective marketing strategies." },
    { title: "On-site Coordination", desc: "Smooth execution on event day." },
    { title: "Budget Management", desc: "Efficient cost handling." }
  ];

  document.getElementById("features").innerHTML = `
    <h2>Our Features</h2>
    <p>Comprehensive Event Solutions</p>
    <div class="grid">
      ${features.map(f => `
        <div class="card">
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </div>
      `).join("")}
    </div>
  `;


  // ================= WHY CHOOSE US =================
  const why = [
    { title: "Proven Expertise", desc: "Years of experience delivering events." },
    { title: "Reliable Service", desc: "Dependable and professional." },
    { title: "Client-Centric Approach", desc: "Focused on your needs." },
    { title: "Time-Saving Solutions", desc: "We handle everything for you." }
  ];

  document.getElementById("why").innerHTML = `
    <h2>Why Choose Us</h2>
    <p>Trusted Event Professionals</p>
    <div class="grid">
      ${why.map(w => `
        <div class="card">
          <h3>${w.title}</h3>
          <p>${w.desc}</p>
        </div>
      `).join("")}
    </div>
  `;


  // ================= EVENTS PREVIEW =================
  const events = [
    {
      title: "Tech Conference 2024",
      desc: "A gathering of tech leaders.",
      img: "images/Depth 7, Frame 0 (11).jpg"
    },
    {
      title: "Corporate Events",
      desc: "Professional corporate gatherings.",
      img: "images/Depth 7, Frame 0.jpg"
    },
    {
      title: "Private Parties",
      desc: "Memorable private events.",
      img: "images/Depth 7, Frame 0 (1).jpg"
    },
    {
      title: "Festivals",
      desc: "Large-scale celebrations.",
      img: "images/Depth 7, Frame 0 (2).jpg"
    }
  ];

  const eventContainer = document.getElementById("events");

  eventContainer.innerHTML = `
    <h2>Events Preview</h2>
    <div class="grid">
      ${events.map(e => `
        <div class="card">
          <img src="${e.img}" alt="${e.title}">
          <h3>${e.title}</h3>
          <p>${e.desc}</p>

          <button class="btn-primary" onclick="goToDetails('${e.title}')">
            View Details
          </button>
        </div>
      `).join("")}
    </div>
  `;


  // ================= TESTIMONIALS =================
  const testimonials = [
    {
      name: "Sophia Carter",
      text: "Absolutely perfect event planning!",
      img: "images/Depth 7, Frame 0 (12).jpg"
    },
    {
      name: "Ethan Bennett",
      text: "Highly professional and well organized.",
      img: "images/Depth 8, Frame 0.jpg"
    },
    {
      name: "Olivia Hayes",
      text: "Creative and responsive team!",
      img: "images/Depth 7, Frame 0 (13).jpg"
    }
  ];

  document.getElementById("testimonials").innerHTML = `
    <h2>Testimonials</h2>
    <div class="grid">
      ${testimonials.map(t => `
        <div class="card">
          <img src="${t.img}" alt="${t.name}">
          <h4>${t.name}</h4>
          <p>⭐⭐⭐⭐⭐</p>
          <p>${t.text}</p>
        </div>
      `).join("")}
    </div>
  `;

});


// ================= NAVIGATION FUNCTIONS =================

// ✅ IMPORTANT (this is what connects to viewdetails page)
function goToDetails(title) {
  localStorage.setItem("selectedEvent", title);
  window.location.href = "viewdetails.html";
}

function goToEvents() {
  window.location.href = "events.html";
}

function goToBooking() {
  window.location.href = "bookyourevent.html";
}