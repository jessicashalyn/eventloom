document.addEventListener("DOMContentLoaded", () => {

  const content = document.getElementById("aboutContent");

  // ================= MAIN CONTENT =================
  content.innerHTML = `

  <div class="box">
    <h3>Our Story</h3>
    <p>
      Founded in 2010, Master Promote began as a small team passionate about events.
      Over the years, we have grown into a leading company delivering exceptional experiences.
    </p>
  </div>

  <div class="box">
    <h3>Our Mission & Vision</h3>
    <p>
      Our mission is to create memorable events that exceed expectations.
      We strive to bring innovation and perfection to every event.
    </p>
  </div>

  <div class="box">
    <h3>Years of Experience</h3>
    <p><strong>14</strong> Years of Experience</p>
  </div>

  <!-- ✅ TEAM SECTION (TEXT + EMPTY CONTAINER) -->
  <div class="box">
    <h3>Our Team</h3>

    <p class="team-desc">
      Our team is composed of seasoned professionals with diverse backgrounds in event planning,
      design, logistics, and marketing. Each member brings a unique set of skills and expertise,
      united by a shared passion for creating exceptional events. We foster a collaborative
      environment where creativity thrives, and every event benefits from our collective
      knowledge and experience.
    </p>

    <div id="teamContainer" class="team"></div>
  </div>

  <div class="box">
    <h3>Why Choose Us?</h3>
    <div class="grid">
      <div class="card">Expertise and Experience</div>
      <div class="card">Personalized Service</div>
      <div class="card">Attention to Detail</div>
      <div class="card">Proven Track Record</div>
    </div>
  </div>
  `;


  // ================= TEAM DATA =================
  const team = [
    {
      name: "Emily Carter",
      role: "Lead Event Planner",
      img: "images/Depth 7, Frame 0 (12).jpg"
    },
    {
      name: "David Lee",
      role: "Creative Director",
      img: "images/Depth 8, Frame 0.jpg"
    },
    {
      name: "Sophia Clark",
      role: "Logistics Manager",
      img: "images/Depth 7, Frame 0 (13).jpg"
    }
  ];

  // ================= RENDER TEAM =================
  const container = document.getElementById("teamContainer");

  container.innerHTML = team.map(member => `
    <div class="member">
      <img src="${member.img}" alt="${member.name}">
      <p>${member.name}</p>
      <small>${member.role}</small>
    </div>
  `).join("");

});

function goToBooking() {
  window.location.href = "bookyourevent.html";
}