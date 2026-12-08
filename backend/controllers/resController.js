const Restaurant = require('../models/Restaurant');

exports.getAllRestaurants = (req, res) => {
  Restaurant.getAll((err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Server error');
    }
    res.json(results);
  });
};

exports.searchRestaurants = (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.json({ message: 'Please enter a search term' });
  }

  Restaurant.search(q, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Server error');
    }

    if (results.length === 0) {
      return res.json({ message: 'No restaurants found' });
    }

    res.json(results);
  });
};
