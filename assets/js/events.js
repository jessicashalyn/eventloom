document.addEventListener("DOMContentLoaded", () => {

  const events = [
    {
      title: "Wedding",
      type: "Wedding",
      budget: "200000-500000",
      location: "Chennai",
      venue: "Banquet Hall",
      img: "images/Depth 7, Frame 0 (1).jpg"
    },
    {
      title: "Birthday Party",
      type: "Birthday Party",
      budget: "50000-100000",
      location: "Bangalore",
      venue: "Hotel",
      img: "images/Depth 7, Frame 0 (2).jpg"
    },
    {
      title: "Name Ceremony",
      type: "Baby Shower",
      budget: "Below 50000",
      location: "Salem",
      venue: "Convention Centre",
      img: "images/Depth 7, Frame 0 (9).jpg"
    },
    {
      title: "Corporate Event",
      type: "Corporate Event",
      budget: "100000-200000",
      location: "Chennai",
      venue: "Outdoor/Open Ground",
      img: "images/Depth 7, Frame 0 (4).jpg"
    },
    {
      title: "Beach Wedding",
      type: "Wedding",
      budget: "200000-500000",
      location: "Salem",
      venue: "Beach/Resort",
      img: "images/Depth 7, Frame 0 (5).jpg"
    },
    {
      title: "Birthday Celebration",
      type: "Birthday Party",
      budget: "50000-100000",
      location: "Madurai",
      venue: "Banquet Hall",
      img: "images/Depth 7, Frame 0 (6).jpg"
    },
    {
      title: "Food and Wine Tasting",
      type: "Corporate Event",
      budget: "100000-200000",
      location: "Bangalore",
      venue: "Convention Centre",
      img: "images/Depth 7, Frame 0 (7).jpg"
    },
    {
      title: "Baby Shower Party",
      type: "Baby Shower",
      budget: "Below 50000",
      location: "Chennai",
      venue: "Hotel",
      img: "images/Depth 7, Frame 0 (10).jpg"
    }
  ];

  const container = document.getElementById("eventContainer");

  // ================= DISPLAY EVENTS =================
  function displayEvents(filteredEvents) {
    container.innerHTML = filteredEvents.map(e => `
      <div class="card">
        <img src="${e.img}" alt="${e.title}">
        <h3>${e.title}</h3>
        <p>${e.location} | ${e.venue}</p>

        <button class="btn-primary" onclick='goToDetails(${JSON.stringify(e)})'>
          View Details
        </button>
      </div>
    `).join("");
  }

  // ================= FILTER FUNCTION =================
  function applyFilters() {
    const type = document.getElementById("typeFilter").value;
    const budget = document.getElementById("budgetFilter").value;
    const location = document.getElementById("locationFilter").value;
    const venue = document.getElementById("venueFilter").value;

    const filtered = events.filter(e =>
      (type === "" || e.type === type) &&
      (budget === "" || e.budget === budget) &&
      (location === "" || e.location === location) &&
      (venue === "" || e.venue === venue)
    );

    displayEvents(filtered);
  }

  // ================= EVENT LISTENERS =================
  document.querySelectorAll("select").forEach(select => {
    select.addEventListener("change", applyFilters);
  });

  // INITIAL LOAD
  displayEvents(events);
});


// ================= GLOBAL FUNCTION =================
function goToDetails(eventData) {
  localStorage.setItem("selectedEvent", JSON.stringify(eventData));
  window.location.href = "viewdetails.html";
}