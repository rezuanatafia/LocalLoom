const express = require('express');
const router = express.Router();
const restaurantController = require('../controllers/resController');

// GET /api/restaurants
router.get('/', restaurantController.getAllRestaurants);
router.get('/search', restaurantController.searchRestaurants);

module.exports = router;