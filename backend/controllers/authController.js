const db = require('../db');

module.exports = {

    signup: (req, res) => {
        const { first_name, last_name, email, phone, pass } = req.body;

        const checkQuery = 'SELECT * FROM users WHERE email = ?';
        db.query(checkQuery, [email], (err, results) => {
            if (err) return res.status(500).json({ error: err });

            if (results.length > 0) {
                return res.status(400).json({ message: 'Email already exists' });
            }

            const insertQuery = `
                INSERT INTO users (first_name, last_name, email, phone, pass)
                VALUES (?, ?, ?, ?, ?)
            `;

            db.query(insertQuery, [first_name, last_name, email, phone, pass], (err) => {
                if (err) return res.status(500).json({ error: err });

                res.json({ message: 'User registered successfully' });
            });
        });
    },

    login: (req, res) => {
        const { email, pass } = req.body;

        console.log("Input Email:", email);
        console.log("Input Password:", pass);

        const query = 'SELECT user_id, first_name, last_name, email, pass FROM users WHERE email = ?';
        
        db.query(query, [email], (err, results) => {
            if (err) {
                console.error("Database error:", err);
                return res.status(500).json({ error: 'Database error' });
            }

            if (results.length === 0) {
                return res.status(400).json({ message: 'Invalid email or password' });
            }

            const user = results[0];

            // Compare plain text
            if (user.pass !== pass) {
                return res.status(400).json({ message: 'Invalid email or password' });
            }

            res.json({
                message: 'Login successful',
                user: {
                    user_id: user.user_id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email
                }
            });
        });
    }
};





