const { Sequelize, DataTypes, Op } = require('sequelize');
require('dotenv').config();

function setupDatabase() {
  const sequelize = new Sequelize(
    process.env.DB_DATABASE,
    process.env.DB_USERNAME,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      dialect: 'mysql',
      logging: false, // Set to console.log to see SQL queries
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    }
  );

  try {
    sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }

  const db = {};

  db.Sequelize = Sequelize;
  db.sequelize = sequelize;
  db.Op = Op;

  // Import models
  db.restaurants = require('./restaurant.model.js')(sequelize, DataTypes);
  db.menu_items = require('./menuItem.model.js')(sequelize, DataTypes);
  db.orders = require('./order.model.js')(sequelize, DataTypes);

  // Setup associations
  Object.keys(db).forEach(modelName => {
    if (db[modelName].associate) {
      db[modelName].associate(db);
    }
  });

  return { db, sequelize, Sequelize };
}

module.exports = setupDatabase();