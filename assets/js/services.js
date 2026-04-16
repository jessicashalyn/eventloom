document.addEventListener("DOMContentLoaded", () => {

  const services = [
    {
      title: "Wedding Planning",
      desc: "Our wedding planning service is designed to create a seamless and unforgettable experience for you and your guests. We handle every aspect, from venue selection and vendor coordination to day-of logistics and post-event follow-up."
    },
    {
      title: "Corporate Event Management",
      desc: "We specialize in managing corporate events that align with your business objectives. From conferences to team-building retreats, we ensure professional execution and impactful experiences."
    },
    {
      title: "Birthday & Private Parties",
      desc: "Celebrate your special moments with our personalized party planning services. We handle themes, décor, catering, and entertainment to create memorable experiences."
    },
    {
      title: "Cultural & Stage Programs",
      desc: "We bring creativity and precision to cultural and stage programs, managing everything from artist coordination to technical production for a flawless event."
    }
  ];

  const container = document.getElementById("servicesContainer");

  container.innerHTML = services.map(service => `
    <div class="service-card">
      <h3>${service.title}</h3>
      <p>${service.desc}</p>
    </div>
  `).join("");

});

// NAVIGATION
function goBooking() {
  window.location.href = "bookyourevent.html";
}