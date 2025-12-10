const { db, sequelize } = require('../models/index');

exports.searchDishes = async (req, res) => {
  try {
    const { name, minPrice, maxPrice } = req.query;

    // Validation
    if (!name || !minPrice || !maxPrice) {
      return res.status(400).json({
        error: 'Missing required parameters',
        message: 'name, minPrice, and maxPrice are required'
      });
    }

    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);

    if (isNaN(min) || isNaN(max)) {
      return res.status(400).json({
        error: 'Invalid price values',
        message: 'minPrice and maxPrice must be valid numbers'
      });
    }

    if (min > max) {
      return res.status(400).json({
        error: 'Invalid price range',
        message: 'minPrice cannot be greater than maxPrice'
      });
    }

    // Query to find restaurants with most ordered dishes
    const results = await sequelize.query(
      `
      SELECT 
        r.id as restaurantId,
        r.name as restaurantName,
        r.city as city,
        m.dish_name as dishName,
        m.price as dishPrice,
        COUNT(o.id) as orderCount
      FROM restaurants r
      INNER JOIN menu_items m ON r.id = m.restaurant_id
      INNER JOIN orders o ON m.id = o.menu_item_id
      WHERE m.dish_name LIKE :dishName
        AND m.price BETWEEN :minPrice AND :maxPrice
      GROUP BY r.id, r.name, r.city, m.id, m.dish_name, m.price
      ORDER BY orderCount DESC
      LIMIT 10
      `,
      {
        replacements: {
          dishName: `%${name}%`,
          minPrice: min,
          maxPrice: max
        },
        type: sequelize.QueryTypes.SELECT
      }
    );


    // Format response
    const restaurants = results.map(result => ({
      restaurantId: result.restaurantId,
      restaurantName: result.restaurantName,
      city: result.city,
      dishName: result.dishName,
      dishPrice: parseFloat(result.dishPrice),
      orderCount: parseInt(result.orderCount)
    }));

    res.json({
      restaurants
    });

  } catch (error) {
    console.error('Error searching dishes:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};