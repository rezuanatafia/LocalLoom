CREATE DATABASE restaurant_db;

USE restaurant_db;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20),
    pass VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE Restaurants(
    res_id INT AUTO_INCREMENT PRIMARY KEY,
    res_name VARCHAR(100) NOT NULL,
    cuisine VARCHAR(50),
    venue VARCHAR(100),
    opening_hours VARCHAR(100),
    rating DECIMAL(2,1),
    descrip TEXT
);

CREATE TABLE bookings (
  booking_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  res_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (res_id) REFERENCES restaurants(res_id)
);


INSERT INTO Restaurants(res_name, cuisine, venue, opening_hours, rating, descrip)
VALUES
('ZenTable', 'Pan-Asian', 'East Nasirabad', '12 PM - 12 AM', 4.2, 'Embark on a Pan-Asian culinary journey!'),
('Blues & Brown', 'Seafood & Steakhouse', 'East Nasirabad', '12 PM - 12 AM', 4.0, 'Inspired by the masterpieces of Van Gogh, we serve the finest seafood and steak, crafted to deliver an unforgettable dining experience.'),
('Club Grille', 'Steakhouse', 'Khulshi', '12 PM - 11 PM', 4.7, 'At the heart of Chittagong culinary scene, proudly introducing the first of its kind steakhouse!🥩'),
('Bella Pizzeria', 'Italian-style', 'East Nasirabad', '1PM - 1AM', 4.2, 'Serving the finest continental and italian dishes now at Nasirabad Chattogram.'),
('Oro Roasters', 'Continental café fare.', 'East Nasirabad', '12PM - 11PM', 4.0, 'Crafting finest coffee since day one. We are happy to serve you with perfection.'),
('Lonestar Steakhouse', 'Steakhouse', 'East Nasirabad', '11AM - 12AM', 4.0, 'Authentic Texas-Style dining experience now at Port City.'),
('Premium Cup', 'Street-style comfort fare', 'Chawkbazaar', '10 AM - 2 AM',4.2 ,'Bite into the Best Waffles in Town!'), 
('Arrosto' , 'Global fusion dining' , 'O.R. Nizam Road' ,'12 PM - 12 AM' , 4.2 , 'We take pride in providing an inspiring dining experience!'), 
('Bir Chattala' ,'Bengali Cuisine' , 'JamalKhan' , '12 PM - 11PM' , 4.2 , 'Best place in country to savor traditional Bengali food and delicious wedding food of Bangladesh'),
('Da Signature' , 'Multi-cuisine'  , 'JamalKhan' , '11 AM - 12 AM' , 3.9 ,'Da Signature Restaurants stands for uniqueness in taste, Consistency in quality, art of serving happiness and effort of creation'),
('Takeout', 'Fast food', 'Golpahar More', '11 AM - 12AM',4.2 ,'Burger~Fries~Shakes'), 
('Burgers World' , 'Fast food' , 'Golpahar More' ,'11 AM - 12 AM' , 4.2 , 'We take pride in providing an inspiring dining experience!'), 
('The Sky Lounge & Restaurant' ,'Multi-cuisine' , 'Golpahar More' , '12 PM - 10 PM.' , 4.2 , 'Elevating dining experiences. Panoramic views, exquisite cuisine, and chic ambiance.🌟🍽️'),
('Wabi Sabi' , 'Pan-Asian'  , 'Khulshi' , '11 AM - 12 AM' , 3.9 , 'Finest Pan-Asian Restaurant in Chattogram'),
('Burgerita', 'Fast food', 'Katalgonj','11 AM - 12 AM', 4.3, 'Love At First Bite'),
('Friolento Restaurant & Cafe', 'Asian', 'CRB', '11 AM - 12 AM', 4.0, '"Friolento" is a Multi-Cuisine Restaurant from the Port City Chittagong.'),
('Chillox', 'Fast food', 'Nasirabad', '11 AM - 12 AM', 4.2, 'We Serve Best burgers in town 🍔'),
('Terracotta Chittagong', 'Asian Fusion', 'Khulshi', '12:30 PM - 10:45 PM', 4.0, 'Terracotta, your go-to place for a Japanese-Asian fusion experience like no other in Chittagong. Warm, cozy atmosphere with fresh, bold flavors. Whether its a laid-back dinner or a special occasion, every visit gives something to remember.'),
('Wind of Change', 'Multi-cuisine', 'East Nasirabad', '11:00 AM - 11:00 PM', 4.0, 'Wind of Change- Rooftop Music Lounge & Multi-Cuisine Restaurant'),
('Sadias kitchen', 'Asian', 'GEC', '9:00 AM - 11:45 PM', 3.9, 'Quick Service Restaurant. Hygenically prepared, popular for Chicken Shawarma, Grilled Chicken, freshly oven-baked Naan, Biriany from long grain Basamati'),
('PizzaBurg' , 'Italian Cuisine' , 'Jamal Khan' , '11AM - 11PM' , 4.7 , 'Beware PizzaBurg is Addictive'),
('Kudos' , 'Fast Food' , 'Jamal Khan' , '11AM - 10:30PM' , 4.5 , 'The signature aroma of our meal comes with distinctive taste and unswerving quality & hygiene'),
('Handi' , 'Indian Cuisine' , 'GEC' , '12:30 - 11PM' , 4.0 , 'Handi Restaurant has a variety of mixed dishes prepared in a heathy environment to ensure a delicious'),
('Florians' , 'Continental' , 'GEC' , '12:01PM - 12:01AM' , 4.5 , 'Welcome to “Florians Café and Bistro”, just the way you like it'),
('Copper Chimney' , 'Multi Cuisine' , 'GEC' , '11AM - 11PM' , 4.2 , 'Thai, Chinese, Indian, Continental & Bangladeshi Multi Cuisine Restaurant'), 
('Peshwarians' , 'Pakistani Cuisine' , 'GEC' , '11 AM - 11 PM' , 3.2 , 'Kabab & Nehari - Authentic Taste'), 
('Dominos Pizza' , 'Italian Cuisine', 'GEC' , '11 AM - 1AM' , 3.8 , '“Get the door, its Dominos”'),
('Serial Griller' , 'Fast Food' , 'GEC' , '12 - 10:30 PM' , 4.1 , '“Chittagong beloved Fast-Food Heaven- serving up irresistible flavors and becoming a city favorite”'),
('Saints Cafe' , 'Coffee Shop' , 'GEC' , '9AM - 11 PM' , 4.5 , '“Saints café at the Peninsula Chittagong offers a sophisticated ambiance and diverse menu, perfect for casual chats, business meetings and quality time”'),
('Tava' , 'Multi-Cuisine' , 'Khulshi' , '12 PM - 10:30 PM' , 4.1 , '“An authentic, multi-cuisine dining experience.”');


ALTER TABLE restaurants
ADD COLUMN occasion VARCHAR(255) NULL;

SELECT * FROM restaurants;

UPDATE restaurants
SET occasion = 'Birthday, anniversary and corporate social'
WHERE res_id IN (1, 4, 8, 21, 27); 

UPDATE restaurants
SET occasion = 'Birthday, anniversary and corporate social'
WHERE res_id = 24;

UPDATE restaurants SET occasion = 'Anniversary and corporate social'
WHERE res_id IN (2,3,6,9);

UPDATE restaurants SET occasion = 'corporate social'
WHERE res_id IN (26, 29);

UPDATE restaurants
SET occasion = 'Birthday, wedding, anniversary and corporate social'
WHERE res_id IN (5,13,14,16,18,19,23,25,30);

UPDATE restaurants
SET occasion = 'Birthday'
WHERE res_id IN (7,11,12,15,17,20,22,28);

DESCRIBE bookings;
SELECT *FROM bookings;

ALTER TABLE bookings
ADD COLUMN booking_date DATE NOT NULL,
ADD COLUMN booking_time TIME NOT NULL;