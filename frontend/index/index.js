const authBtn = document.getElementById("authBtn");
const userId = localStorage.getItem("user_id");


const track = document.getElementById('cuisineTrack');
const slideLeft = document.getElementById('slideLeft');
const slideRight = document.getElementById('slideRight');

const scrollAmount = 250;

slideRight.addEventListener('click', () => {
  track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
});

slideLeft.addEventListener('click', () => {
  track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
});



// RESTAURANTS
  const API_BASE = 'http://127.0.0.1:5500/api/restaurants';
  const container = document.querySelector('.res-grid');

  function renderRestaurants(data) {
    container.innerHTML = '';

    if (data.message) {
      container.innerHTML = `<p>${data.message}</p>`;
      return;
    }

    data.forEach(r => {
      const imageUrl = `http://127.0.0.1:5500/images/${r.res_id}.jpg`;
      const stars = '★'.repeat(Math.floor(r.rating)) + '☆'.repeat(5 - Math.floor(r.rating));

      container.innerHTML += `
        <div class="res-container">
          <img class="image" src="${imageUrl}">
          <div class="content">
            <div class="stars">${stars}</div>
            <h3>${r.res_name}</h3>
            <p>
              🍽️ ${r.descrip}<br>
              <strong>Opening hours:</strong> ${r.opening_hours}<br>
              <strong>Cuisine:</strong> ${r.cuisine}<br>
              <strong>Occasion:</strong> ${r.occasion}<br>
              <strong>Venue:</strong> ${r.venue}
            </p>
              <a href="/booking/booking.html?res_id=${r.res_id}">
              <button class="book-btn">Reserve Table</button>
            </a>
          </div>
        </div>
      `;
    });
  }

fetch(API_BASE)
  .then(res => res.json())
  .then(renderRestaurants)
  .catch(console.error);

  // Load all restaurants initially
        function loadAllRestaurants() {
            fetch(API_BASE)
                .then(res => res.json())
                .then(renderRestaurants)
                .catch(err => console.error('Error fetching restaurants:', err));
        }
        loadAllRestaurants();

        // Search button click
const searchInput = document.getElementById('siteSearch');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');

// Search button click
if (searchBtn) {
  searchBtn.addEventListener('click', async () => {
    const query = searchInput.value.trim();
    if (!query) return;

    try {
      const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`)
      const data = await res.json();
      renderRestaurants(data);
    } catch (err) {
      console.error('Error searching restaurants:', err);
    }
  });
}

// Enter key support (THIS is your snippet)
if (searchInput) {
  searchInput.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (!query) return;

      try {
        const res = await fetch(`${API_BASE}/search?q=${query}`);
        const data = await res.json();
        renderRestaurants(data);
      } catch (err) {
        console.error('Error searching restaurants:', err);
      }
    }
  });
}

// Clear button
if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    loadAllRestaurants();
  });
}

const loggedInUserId = 1; // replace with actual user session value

async function reserveRestaurant(resId) {
  try {
    const res = await fetch('http://127.0.0.1:5500/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: loggedInUserId, res_id: resId })
    });
    const data = await res.json();
    alert(data.message || 'Booking created');
  } catch (err) {
    console.error('Error creating booking:', err);
    alert('Failed to create booking');
  }
}


if (authBtn) {
  if (userId) {
    // USER IS LOGGED IN
    authBtn.textContent = "Logout";
    authBtn.href = "#";

    authBtn.addEventListener("click", (e) => {
      e.preventDefault();

      localStorage.removeItem("user_id");
      alert("Logged out successfully");

      window.location.href = "/index/index.html";
    });
  } else {
    // USER IS LOGGED OUT
    authBtn.textContent = "Login";
    authBtn.href = "/login/login.html";
  }
}
