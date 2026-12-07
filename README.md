# LocalLoom – Restaurant Booking App

LocalLoom is a full-stack web app that helps people in Chattogram discover restaurants and reserve tables online. Users can browse restaurants, search for them, and manage their reservations from one place.

**Team members are :** 
- Rezuana Tafia
- Ziana Akther
- Shahrier Efaz

## About the project
Visitors can browse the restaurant list freely, but they must **sign up and log in** before they can book a table. After logging in, a user can pick a restaurant, choose a date and time, and confirm the reservation. All bookings are saved in a MySQL database and shown on the user's own "My Bookings" page.

## Features
- **User accounts:** sign up and log in
- **Search restaurants** by name, cuisine, venue or occasion (for example birthday, anniversary or corporate events)
- **Book a table** by choosing a restaurant, date and time (login required)
- **My Bookings dashboard:** view all your reservations with date, time and restaurant
- **Cancel a booking:** delete a reservation you no longer need
- **Database-backed:** restaurants, users and bookings are stored in MySQL

## Screenshots
![Home page](screenshots/home.png)
![Restaurants page](screenshots/restaurants.png)
![Login page](screenshots/login.png)
![Booking page](screenshots/booking.png)
![My bookings](screenshots/mybookings.png)

## Built with
HTML, CSS, JavaScript, Node.js, Express, MySQL

## How to run
1. Install Node.js and MySQL.
2. Create the database by running `database.sql` in MySQL.
3. In the `backend` folder, create a `.env` file:
   ```
   DB_PASSWORD=your_mysql_password
   ```
4. Install and start:
   ```
   cd backend
   npm install
   node server.js
   ```
5. Open http://127.0.0.1:5500/ in your browser.