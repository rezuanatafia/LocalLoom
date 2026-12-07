// 1) Get the logged-in user ID
const userId = Number(localStorage.getItem("user_id"));

if (!userId) {
  alert("Please log in to view your bookings.");
  window.location.href = "/login/login.html";
}

// 2) Elements
const tbody = document.getElementById("bookingTableBody");
const newBtn = document.getElementById("newBookingBtn");

// 3) Navigate to index to make a new booking
newBtn.addEventListener("click", () => {
  window.location.href = "/index/index.html#Explore";
});

// 4) Fetch your bookings
async function loadBookings() {
  try {
    const res = await fetch(`http://127.0.0.1:5500/api/booking/${userId}`);
    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to load bookings");
      return;
    }
    renderRows(data.bookings || []);
  } catch (err) {
  console.error("Frontend render error:", err);
  alert("Something broke while displaying bookings.");
}
}

// 5) Render table rows
function renderRows(bookings) {
  tbody.innerHTML = "";

  if (bookings.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = "No bookings yet. Click 'Reserve More Tables' to make one.";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  bookings.forEach(b => {
   
    const tr = document.createElement("tr");

    const dateCell = document.createElement("td");

    dateCell.textContent = b.booking_date;
    const timeCell = document.createElement("td");
    timeCell.textContent = b.booking_time.slice(0, 5);

    const restaurantCell = document.createElement("td");
    restaurantCell.textContent = b.restaurant_name;

    const userCell = document.createElement("td");
    userCell.textContent = `${b.first_name} ${b.last_name}`;

    const actionCell = document.createElement("td");
    const delBtn = document.createElement("button");
    delBtn.classList.add("delete-btn");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => deleteBooking(b.booking_id));
    actionCell.appendChild(delBtn);

  tr.appendChild(dateCell);
  tr.appendChild(timeCell);
  tr.appendChild(restaurantCell);
  tr.appendChild(userCell);
  tr.appendChild(actionCell);

    tbody.appendChild(tr);
  });
}

// 6) Delete booking
async function deleteBooking(bookingId) {
  if (!confirm("Delete this reservation?")) return;

  try {
    const res = await fetch(`http://127.0.0.1:5500/api/booking/${bookingId}`, {
      method: "DELETE"
    });
    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to delete booking");
      return;
    }

    // Reload after deletion
    loadBookings();
    console.log(data.bookings);

  } catch (err) {
    console.error(err);
    alert("Error connecting to backend while deleting.");
  }
}

// 7) Init
loadBookings();