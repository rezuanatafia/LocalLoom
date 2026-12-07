UPDATE restaurants
SET res_name = 'Arrosto'
WHERE res_id = '8';

SELECT * FROM restaurants;

DESCRIBE restaurants;
DESCRIBE bookings;
DESCRIBE users;

TRUNCATE table bookings;

SELECT 
    b.booking_id,
    b.user_id,
    b.booking_date,
    b.booking_time,
    b.num_of_people,
    r.res_name AS restaurant_name
FROM bookings b
JOIN restaurants r
    ON b.restaurant_id = r.res_id
ORDER BY b.booking_date, b.booking_time;

SELECT 
    b.booking_id,
    u.user_id,
    b.restaurant_id,
    b.booking_date,
    b.booking_time,
    b.num_of_people
FROM bookings b
JOIN users u
    ON b.user_id = u.user_id
ORDER BY b.booking_date, b.booking_time;


DROP table guest;

TRUNCATE TABLE bookings;

drop DATABASE restaurant_db

SELECT booking_id, booking_date FROM bookings;
