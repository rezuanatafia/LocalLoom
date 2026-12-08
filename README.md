# LocalLoom – Restaurant Booking App

LocalLoom is a full-stack web application that helps users discover restaurants in Chattogram and reserve tables online.

## Team Members

- Rezuana Tafia
- Ziana Akther
- Shahrier Efaz

## About the Project

Users can browse restaurants without creating an account. However, they must sign up and log in before making a reservation.

After logging in, users can select a restaurant, choose a date and time, and confirm their booking. All reservations are stored in a MySQL database and displayed on the user's personal **My Bookings** page.

## Features

- **User Authentication:** Users can sign up and log in.
- **Restaurant Discovery:** Browse available restaurants.
- **Restaurant Search:** Search restaurants by name, cuisine, venue, or occasion, such as birthdays, anniversaries, and corporate events.
- **Table Reservation:** Choose a restaurant, date, and time to reserve a table.
- **My Bookings Dashboard:** View personal reservations with restaurant names, dates, and times.
- **Booking Cancellation:** Cancel existing reservations.
- **Database Integration:** Store user accounts, restaurant information, and bookings in MySQL.

## Screenshots

### 1. Home Page

![Home Page](screenshots/home.png)

### 2. Restaurants Page

![Restaurants Page](screenshots/restaurants.png)

### 3. Login Page

![Login Page](screenshots/login.png)

### 4. Booking Page

![Booking Page](screenshots/booking.png)

### 5. My Bookings Page

![My Bookings Page](screenshots/mybooking.png)

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MySQL

## Project Structure

```text
LocalLoom/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── booking/
│   ├── images/
│   ├── index/
│   ├── login/
│   ├── mybooking/
│   └── restaurant/
│
├── screenshots/
│   ├── home.png
│   ├── restaurants.png
│   ├── login.png
│   ├── booking.png
│   └── mybooking.png
│
├── database.sql
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [MySQL](https://www.mysql.com/)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/rezuanatafia/LocalLoom.git
```

**2. Navigate to the project directory**

```bash
cd LocalLoom
```

**3. Set up the database**

Open MySQL and execute the `database.sql` file to create the required database and tables.

**4. Configure environment variables**

Navigate to the backend directory:

```bash
cd backend
```

Create a `.env` file inside the backend folder and add your MySQL password:

```env
DB_PASSWORD=your_mysql_password
```

Replace `your_mysql_password` with your actual MySQL password.

**5. Install backend dependencies**

```bash
npm install
```

**6. Start the backend server**

```bash
node server.js
```

**7. Run the frontend**

Open the frontend using VS Code Live Server or another local development server.

If using Live Server, visit:

```text
http://127.0.0.1:5500/
```

## Future Improvements

- Improve the user interface and responsiveness.
- Add more restaurant discovery options.
- Enhance the reservation management system.

---

**LocalLoom** – Discover restaurants. Reserve your table. Enjoy your experience.