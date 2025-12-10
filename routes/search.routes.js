const express = require('express');
const router = express.Router();
const searchController = require('../controllers/search.controller');

router.get('/dishes', searchController.searchDishes);

module.exports = router;